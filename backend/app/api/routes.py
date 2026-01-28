from fastapi import APIRouter
from backend.app.schemas.schemas import TodoCreate, TodoCheck, EditItem
from backend.app.servecies.servecies import (
    create_ToDo,
    get_All_Task,
    edit_ToDo,
    delete_Task,
    check_task
)

router = APIRouter(prefix="/todos", tags=["Todos"])


@router.get("/")
async def read_all():
    return await get_All_Task()


@router.post("/")
async def create_item(todo: TodoCreate):
    return await create_ToDo(todo.dict())


@router.put("/item/{id}")
async def edit_item(id: str, item: EditItem):
    return await edit_ToDo(id, item.dict())


@router.delete("/item/{id}")
async def delete_item(id: str):
    return await delete_Task(id)


@router.put("/item/{id}/check")
async def check_item_List(id: str, item: TodoCheck):
    return await check_task(id, item.check)
