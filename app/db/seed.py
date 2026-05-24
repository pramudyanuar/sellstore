from app.db.database import SessionLocal
from app.db.database import Base
from app.db.database import engine

from app.models.product import Product

# create tables
Base.metadata.create_all(bind=engine)

db = SessionLocal()

# optional: clear old data
db.query(Product).delete()

products = [

    Product(
        name="Sepatu",
        price=320000,
        old_price=450000,
        stock=12,
        image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
        sizes="40,41,42,43,44"
    ),

    Product(
        name="Kaos Kaki",
        price=35000,
        old_price=55000,
        stock=25,
        image="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
        sizes="M,L"
    ),

    Product(
        name="Kemeja",
        price=210000,
        old_price=300000,
        stock=8,
        image="https://images.unsplash.com/photo-1578932750294-708d3249ded5?w=300",
        sizes="S,M,L,XL"
    ),

    Product(
        name="Celana",
        price=190000,
        old_price=270000,
        stock=15,
        image="https://images.unsplash.com/photo-1542272604-787c62d465d1?w=300",
        sizes="28,30,32,34"
    ),

    Product(
        name="Dasi",
        price=85000,
        old_price=120000,
        stock=0,
        image="https://images.unsplash.com/photo-1609529400971-4cf049ea44a0?w=300",
        sizes="One Size"
    ),

    Product(
        name="Topi",
        price=110000,
        old_price=160000,
        stock=5,
        image="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300",
        sizes="Adjustable"
    )
]

db.add_all(products)

db.commit()

db.close()

print("seed success")