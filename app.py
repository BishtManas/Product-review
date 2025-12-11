from flask import Flask, request, render_template, send_file, redirect, url_for
import cv2
import numpy as np
import mediapipe as mp
from PIL import Image
import io

app = Flask(__name__)

mp_pose = mp.solutions.pose

def detect_shoulders(image_rgb):
    """
    Returns (left_shoulder_xy, right_shoulder_xy) in image pixel coords
    or None if not found.
    """
    h, w, _ = image_rgb.shape
    with mp_pose.Pose(static_image_mode=True, model_complexity=1) as pose:
        results = pose.process(image_rgb)
        if not results.pose_landmarks:
            return None
        lm = results.pose_landmarks.landmark
        # MediaPipe pose: 11 = left_shoulder, 12 = right_shoulder
        ls = lm[11]
        rs = lm[12]
        left = (int(ls.x * w), int(ls.y * h))
        right = (int(rs.x * w), int(rs.y * h))
        return left, right

def alpha_composite(bg_bgr, fg_rgba, x, y):
    """
    Overlay fg_rgba (PIL Image or numpy RGBA) onto bg_bgr (numpy BGR).
    x,y => top-left on bg where fg will be placed.
    Returns composited BGR image.
    """
    bg_h, bg_w = bg_bgr.shape[:2]

    if isinstance(fg_rgba, Image.Image):
        fg = np.array(fg_rgba)
    else:
        fg = fg_rgba  

    # ensure RGBA
    if fg.shape[2] == 3:
        # no alpha -> create mask full
        alpha = np.ones((fg.shape[0], fg.shape[1]), dtype=np.uint8) * 255
        fg = np.dstack([fg, alpha])

    fh, fw = fg.shape[:2]

    # clip region
    x1, y1 = max(x, 0), max(y, 0)
    x2, y2 = min(x + fw, bg_w), min(y + fh, bg_h)

    if x1 >= x2 or y1 >= y2:
        return bg_bgr  # nothing to overlay

    fg_x1 = x1 - x
    fg_y1 = y1 - y
    fg_x2 = fg_x1 + (x2 - x1)
    fg_y2 = fg_y1 + (y2 - y1)

    roi = bg_bgr[y1:y2, x1:x2].astype(float)
    fg_part = fg[fg_y1:fg_y2, fg_x1:fg_x2].astype(float)

    alpha = fg_part[:, :, 3] / 255.0
    alpha = alpha[..., np.newaxis]

    fg_rgb = fg_part[:, :, :3]

    out = (alpha * fg_rgb + (1 - alpha) * roi)
    bg_bgr[y1:y2, x1:x2] = out.astype(np.uint8)
    return bg_bgr

def transform_dress(dress_img_pil, left_sh, right_sh, dress_shoulder_px=200):
    """
    Scale & rotate dress image so that its shoulder line width becomes
    distance between left_sh and right_sh.
    dress_shoulder_px: approximate pixel distance between shoulders in the source dress image.
    Returns transformed PIL RGBA image and top-left offset to place such that shoulders align.
    We'll place the dress so that its shoulder mid-point matches the person shoulder mid-point.
    """
    # person
    px_left, py_left = left_sh
    px_right, py_right = right_sh
    person_dist = np.hypot(px_right - px_left, py_right - py_left)
    person_mid = ((px_left + px_right) / 2.0, (py_left + py_right) / 2.0)

    # dress
    dress = dress_img_pil.convert("RGBA")
    dw, dh = dress.size

    # compute scale factor (target shoulder width / original dress shoulder width)
    if dress_shoulder_px <= 0:
        dress_shoulder_px = dw * 0.5  # fallback
    scale = person_dist / float(dress_shoulder_px)

    new_w = max(1, int(dw * scale))
    new_h = max(1, int(dh * scale))
    dress_resized = dress.resize((new_w, new_h), resample=Image.BICUBIC)

    # rotation angle (degrees) from dress shoulders direction to person shoulders direction.
    # For simplicity we assume original dress is horizontally aligned (0 deg).
    angle = np.degrees(np.arctan2(py_right - py_left, px_right - px_left))

    dress_rotated = dress_resized.rotate(angle, expand=True, resample=Image.BICUBIC)

    # compute top-left such that dress shoulder midpoint aligns with person_mid.
    # We approximate dress shoulder midpoint as (rotated_width/2, shoulder_y), but since we don't
    # have exact shoulder y in dress, we assume shoulders are at 25% height from top (tweakable).
    rrw, rrh = dress_rotated.size
    shoulder_relative_y = int(rrh * 0.20)  # tune if needed

    top_left_x = int(person_mid[0] - rrw / 2)
    top_left_y = int(person_mid[1] - shoulder_relative_y)

    return dress_rotated, top_left_x, top_left_y

@app.route("/", methods=["GET"])
def index():
    return render_template("index.html")

@app.route("/try", methods=["POST"])
def try_on():
    if "photo" not in request.files or "dress" not in request.files:
        return redirect(url_for("index"))

    photo_file = request.files["photo"]
    dress_file = request.files["dress"]

    # Read images into OpenCV / PIL
    photo_bytes = photo_file.read()
    npimg = np.frombuffer(photo_bytes, np.uint8)
    person_bgr = cv2.imdecode(npimg, cv2.IMREAD_COLOR)
    if person_bgr is None:
        return "Invalid person image", 400

    # For media pipe we need RGB
    person_rgb = cv2.cvtColor(person_bgr, cv2.COLOR_BGR2RGB)

    shoulders = detect_shoulders(person_rgb)
    if shoulders is None:
        return "Could not detect shoulders. Try a full-body photo with clear shoulders visible.", 400

    left_sh, right_sh = shoulders

    # load dress as PIL image (supports PNG with alpha)
    dress_img_pil = Image.open(io.BytesIO(dress_file.read())).convert("RGBA")

    # try to compute dress_shoulder_px automatically using non-transparent row widths: estimate width of top area
    dress_np = np.array(dress_img_pil)
    alpha = dress_np[:, :, 3]
    nonzero_cols = np.where(alpha.sum(axis=0) > 0)[0]
    if len(nonzero_cols) > 0:
        dress_shoulder_px_est = nonzero_cols[-1] - nonzero_cols[0]
    else:
        dress_shoulder_px_est = dress_img_pil.size[0] // 2

    transformed_dress, tx, ty = transform_dress(dress_img_pil, left_sh, right_sh, dress_shoulder_px_est)

    # composite
    composited = alpha_composite(person_bgr.copy(), transformed_dress, tx, ty)

    # encode to jpeg bytes and send
    _, buf = cv2.imencode(".jpg", composited)
    return send_file(io.BytesIO(buf.tobytes()), mimetype="image/jpeg")

if __name__ == "__main__":
    app.run(debug=True)
