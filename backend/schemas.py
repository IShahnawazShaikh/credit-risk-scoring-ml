
from typing import Literal
from pydantic import BaseModel, Field, ConfigDict


class PredictionRequest(BaseModel):

    # Reject NaN and infinite numeric values.
    model_config = ConfigDict(allow_inf_nan=False)

    # --------------------------------------------------------
    # CUSTOMER INFORMATION
    # --------------------------------------------------------

    # Credit limit must be strictly greater than zero.
    credit_limit: float = Field(gt=0)

    # Accept only the gender codes used in the dataset.
    # 1 = Male, 2 = Female
    sex: Literal[1, 2]

    # Retain all education codes observed during training.
    education: Literal[0, 1, 2, 3, 4, 5, 6]

    # Retain all marriage codes observed during training.
    marriage: Literal[0, 1, 2, 3]

    # Minimum customer age for our demo application.
    age: int = Field(ge=18)

    # --------------------------------------------------------
    # HISTORICAL REPAYMENT STATUS
    # --------------------------------------------------------

    # Repayment status codes include negative values,
    # zero and positive repayment delay categories.
    #
    # Both lower and upper boundaries are inclusive.

    pay_0: int = Field(ge=-2, le=9)
    pay_2: int = Field(ge=-2, le=9)
    pay_3: int = Field(ge=-2, le=9)
    pay_4: int = Field(ge=-2, le=9)
    pay_5: int = Field(ge=-2, le=9)
    pay_6: int = Field(ge=-2, le=9)

    # --------------------------------------------------------
    # HISTORICAL BILL AMOUNTS
    # --------------------------------------------------------

    # Negative bill amounts are allowed because customers
    # may have credit balances, refunds or overpayments.

    bill_amt1: float
    bill_amt2: float
    bill_amt3: float
    bill_amt4: float
    bill_amt5: float
    bill_amt6: float

    # --------------------------------------------------------
    # HISTORICAL PAYMENT AMOUNTS
    # --------------------------------------------------------

    # Payment amounts must be non-negative.
    # Zero represents no payment during that period.

    pay_amt1: float = Field(ge=0)
    pay_amt2: float = Field(ge=0)
    pay_amt3: float = Field(ge=0)
    pay_amt4: float = Field(ge=0)
    pay_amt5: float = Field(ge=0)
    pay_amt6: float = Field(ge=0)
