from pydantic import BaseModel,constr


class TodoCreate(BaseModel):
    item: constr(strip_whitespace=True, min_length=1)


class TodoCheck(BaseModel):
    check: bool


class EditItem(BaseModel):
    item: constr(strip_whitespace=True, min_length=1)

