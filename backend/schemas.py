
from typing import Literal
from pydantic import BaseModel, Field, ConfigDict


class PredictionRequest(BaseModel):

    model_config = ConfigDict(allow_inf_nan=False)

    credit_limit: float = Field(gt=0)

    sex: Literal[1, 2]

    # Retain all education codes observed during training.
    education: Literal[0, 1, 2, 3, 4, 5, 6]

    # Retain all marriage codes observed during training.
    marriage: Literal[0, 1, 2, 3]

    age: int = Field(ge=18)

    pay_0: int = Field(ge=-2, le=9)
    pay_2: int = Field(ge=-2, le=9)
    pay_3: int = Field(ge=-2, le=9)
    pay_4: int = Field(ge=-2, le=9)
    pay_5: int = Field(ge=-2, le=9)
    pay_6: int = Field(ge=-2, le=9)

    # Negative bill amounts are allowed because customers
    # may have credit balances, refunds or overpayments.

    bill_amt1: float
    bill_amt2: float
    bill_amt3: float
    bill_amt4: float
    bill_amt5: float
    bill_amt6: float

    pay_amt1: float = Field(ge=0)
    pay_amt2: float = Field(ge=0)
    pay_amt3: float = Field(ge=0)
    pay_amt4: float = Field(ge=0)
    pay_amt5: float = Field(ge=0)
    pay_amt6: float = Field(ge=0)
