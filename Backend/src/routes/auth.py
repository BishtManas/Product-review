from fastapi import APIRouter, Depends, Body
from fastapi import HTTPException
from fastapi_jwt_auth import AuthJWT
from pydantic import BaseModel
from models.user import User
from utils.validators import validate_email, validate_password, validate_name
from utils.helpers import success_response, error_response

router = APIRouter()

class RegisterSchema(BaseModel):
    email: str
    password: str
    full_name: str


class LoginSchema(BaseModel):
    email: str
    password: str


class UpdateProfileSchema(BaseModel):
    full_name: str


class ChangePasswordSchema(BaseModel):
    old_password: str
    new_password: str


class DeleteAccountSchema(BaseModel):
    password: str


@router.post("/register")
def register(data: RegisterSchema, Authorize: AuthJWT = Depends()):
    
    email = data.email.strip()
    password = data.password
    full_name = data.full_name.strip()

    is_valid, message = validate_email(email)

    if not is_valid:
        raise HTTPException(status_code=400, detail=message)
    is_valid, message = validate_password(password)

    if not is_valid:
        raise HTTPException(status_code=400, detail=message)
    is_valid, message = validate_name(full_name)

    if not is_valid:
        raise HTTPException(status_code=400, detail=message)
    
    if User.find_by_email(email):
        return error_response("Email already registered", 409)
    user_id = User.create(email, password, full_name)

    if not user_id:
        return error_response("Failed to create user", 500)
    user = User.find_by_id(user_id)

    access_token = access_token = Authorize.create_access_token(subject=str(user_id))

    
    return success_response({
        "user": {
            "id": user["id"],
            "email": user["email"],
            "full_name": user["full_name"]
        },
        "access_token": access_token
    }, "Registration successful", 201)




@router.post("/login")
def login(data: LoginSchema, Authorize: AuthJWT = Depends()):
    
    email = data.email.strip()
    password = data.password
    is_valid, message = validate_email(email)

    if not is_valid:
        raise HTTPException(status_code=400, detail=message)
    if not password:
        return error_response("Password is required", 400)
    user = User.verify_password(email, password)
    # print(user)
    # print(user['id'])
    if not user:
        return error_response("Invalid email or password", 401)
    access_token = Authorize.create_access_token(subject=str(user['id']))


    return success_response({
        "user": {
            "id": user["id"],
            "email": user["email"],
            "full_name": user["full_name"]
        },
        "access_token": access_token
    }, "Login successful")


@router.get("/profile")
def get_profile(Authorize: AuthJWT = Depends()):
    
    Authorize.jwt_required()
    user_id = Authorize.get_jwt_subject()
    # print("===========", user_id)
    user = User.find_by_id(user_id)

    if not user:
        return error_response("User not found", 404)
    
    return success_response({
        "user": {
            "id": user["id"],
            "email": user["email"],
            "full_name": user["full_name"],
            "created_at": str(user["created_at"])
        }
    }, "Profile fetched successfully")

@router.put("/profile")
def update_profile(
    data: UpdateProfileSchema,
    Authorize: AuthJWT = Depends()
):
    
    Authorize.jwt_required()
    user_id = Authorize.get_jwt_subject()
    is_valid, message = validate_name(data.full_name)
    if not is_valid:
        raise HTTPException(status_code=400, detail=message)
    user = User.update_profile(user_id, data.full_name.strip())
    if not user:
        return error_response("Failed to update profile", 500)
    
    return success_response({
        "user": {
            "id": user["id"],
            "email": user["email"],
            "full_name": user["full_name"]
        }
    }, "Profile updated successfully")


@router.post("/change-password")
def change_password(
    data: ChangePasswordSchema,
    Authorize: AuthJWT = Depends()
):

    Authorize.jwt_required()
    user_id = Authorize.get_jwt_subject()
    is_valid, message = validate_password(data.new_password)

    if not is_valid:
        raise HTTPException(status_code=400, detail=message)
    
    success = User.change_password(
        user_id,
        data.old_password,
        data.new_password
    )
    if success:
        return success_response(None, "Password changed successfully")
    else:
        return error_response("Current password is incorrect", 401)
    


@router.post("/delete-account")
def delete_account(

    data: DeleteAccountSchema,
    Authorize: AuthJWT = Depends()
):

    Authorize.jwt_required()
    user_id = Authorize.get_jwt_subject()

    user = User.find_by_id(user_id)
    if not user:
        return error_response("User not found", 404)
    verified = User.verify_password(user["email"], data.password)

    if not verified:
        return error_response("Incorrect password", 401)
    User.delete_user(user_id)
    return success_response(None, "Account deleted successfully")
