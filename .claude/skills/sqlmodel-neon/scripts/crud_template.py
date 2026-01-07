# CRUD Endpoint Template
# Copy and adapt this for your models

from fastapi import APIRouter, HTTPException, Depends, status
from sqlmodel import Session, select
from typing import Optional

# Import your database and models
# from app.database import get_session
# from app.models import YourModel
# from app.schemas import YourModelCreate, YourModelRead, YourModelUpdate

router = APIRouter(prefix="/items", tags=["items"])

# ============================================================================
# CREATE
# ============================================================================

@router.post("", response_model=None, status_code=status.HTTP_201_CREATED)
async def create_item(
    item_data: None,  # Replace with YourModelCreate
    session: Session = Depends(None),  # Replace with get_session
):
    """Create a new item."""
    item = None  # Replace with: YourModel.from_orm(item_data)
    session.add(item)
    session.commit()
    session.refresh(item)
    return item

# ============================================================================
# READ - All with Pagination
# ============================================================================

@router.get("", response_model=list)
async def read_items(
    session: Session = Depends(None),  # Replace with get_session
    skip: int = 0,
    limit: int = 10,
    # Add filters as needed:
    # category: Optional[str] = None,
    # search: Optional[str] = None,
):
    """Read all items with pagination."""
    query = select(None)  # Replace with: select(YourModel)

    # Add filtering logic here
    # if category:
    #     query = query.where(YourModel.category == category)
    # if search:
    #     query = query.where(YourModel.name.ilike(f"%{search}%"))

    return session.exec(
        query.offset(skip).limit(limit)
    ).all()

# ============================================================================
# READ - One
# ============================================================================

@router.get("/{item_id}", response_model=None)
async def read_item(
    item_id: int,
    session: Session = Depends(None),  # Replace with get_session
):
    """Read a specific item by ID."""
    item = session.get(None, item_id)  # Replace with: session.get(YourModel, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

# ============================================================================
# UPDATE
# ============================================================================

@router.put("/{item_id}", response_model=None)
async def update_item(
    item_id: int,
    item_data: None,  # Replace with YourModelUpdate
    session: Session = Depends(None),  # Replace with get_session
):
    """Update an existing item."""
    item = session.get(None, item_id)  # Replace with: session.get(YourModel, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")

    # Only update fields that were provided
    item_update_data = item_data.dict(exclude_unset=True)
    for key, value in item_update_data.items():
        setattr(item, key, value)

    session.add(item)
    session.commit()
    session.refresh(item)
    return item

# ============================================================================
# DELETE
# ============================================================================

@router.delete("/{item_id}")
async def delete_item(
    item_id: int,
    session: Session = Depends(None),  # Replace with get_session
):
    """Delete an item."""
    item = session.get(None, item_id)  # Replace with: session.get(YourModel, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")

    session.delete(item)
    session.commit()
    return {"ok": True}

# ============================================================================
# BULK OPERATIONS (Optional)
# ============================================================================

@router.post("/bulk/create")
async def bulk_create_items(
    items_data: list,  # Replace with: list[YourModelCreate]
    session: Session = Depends(None),  # Replace with get_session
):
    """Create multiple items at once."""
    items = [None for _ in items_data]  # Replace with: [YourModel.from_orm(item) for item in items_data]
    session.add_all(items)
    session.commit()
    return {"created": len(items)}

@router.delete("/bulk")
async def bulk_delete_items(
    item_ids: list[int],
    session: Session = Depends(None),  # Replace with get_session
):
    """Delete multiple items."""
    # Method 1: Delete individually
    for item_id in item_ids:
        item = session.get(None, item_id)  # Replace with: session.get(YourModel, item_id)
        if item:
            session.delete(item)
    session.commit()
    return {"deleted": len(item_ids)}

    # Method 2: Bulk delete (more efficient)
    # from sqlalchemy import delete
    # session.exec(delete(YourModel).where(YourModel.id.in_(item_ids)))
    # session.commit()
    # return {"deleted": len(item_ids)}
