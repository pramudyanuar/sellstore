from pydantic import BaseModel


class ProductResponse(BaseModel):
    id: int
    name: str
    price: int
    old_price: int
    stock: int
    image: str
    sizes: str

    class Config:
        from_attributes = True