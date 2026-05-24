from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.product import Product

router = APIRouter()


@router.get("/api/products")
def get_products(db: Session = Depends(get_db)):

    products = db.query(Product).all()

    return products