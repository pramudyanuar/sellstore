from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String

from app.db.database import Base


class Product(Base):

    __tablename__ = "products"

    id = Column(Integer, primary_key=True)

    name = Column(String, nullable=False)

    price = Column(Integer, nullable=False)

    old_price = Column(Integer, nullable=False)

    stock = Column(Integer, default=0)

    image = Column(String)

    sizes = Column(String)