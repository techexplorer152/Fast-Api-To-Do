from backend.app.core.database import todo_collection
from bson.objectid import ObjectId


async def create_ToDo(item: dict):
    result = await todo_collection.insert_one(item)
    item["_id"] = str(result.inserted_id)
    return item


async def get_All_Task():
    tasks = []
    async for todo in todo_collection.find():
        todo["_id"] = str(todo["_id"])
        tasks.append(todo)
    return tasks

async def delete_Task(todo_id: str):
    await todo_collection.delete_one(
        {"_id": ObjectId(todo_id)}
    )
    return {"message": "Todo deleted"}


async def edit_ToDo(todo_id: str, item: dict):
    await todo_collection.update_one(
        {'_id': ObjectId(todo_id)},
        {"$set": item}
    )
    todo = await todo_collection.find_one(
        {"_id": ObjectId(todo_id)}
    )
    todo["_id"] = str(todo["_id"])
    return todo


async def check_task(todo_id: str, check_value: bool):
    await todo_collection.update_one(
        {'_id': ObjectId(todo_id)},
        {"$set": {"check": check_value}}
    )

    todo = await todo_collection.find_one({'_id': ObjectId(todo_id)})
    todo["_id"] = str(todo["_id"])
    return todo


