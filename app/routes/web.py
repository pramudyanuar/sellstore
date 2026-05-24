from fastapi import APIRouter
from fastapi import Request
from fastapi import Depends

from fastapi.templating import Jinja2Templates

from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.product import Product

router = APIRouter()

templates = Jinja2Templates(
    directory="app/templates"
)


@router.get("/")
def home(
    request: Request,
    db: Session = Depends(get_db)
):

    products = db.query(Product).all()

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "products": products
        }
    )   