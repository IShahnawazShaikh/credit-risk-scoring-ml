FROM public.ecr.aws/lambda/python:3.14

# Install only the dependencies required for model inference.
COPY requirements-prod.txt ${LAMBDA_TASK_ROOT}/

RUN pip install --no-cache-dir \
    -r ${LAMBDA_TASK_ROOT}/requirements-prod.txt

# Package the application and trained model artifacts.
COPY backend/ ${LAMBDA_TASK_ROOT}/backend/
COPY models/ ${LAMBDA_TASK_ROOT}/models/

# Lambda invokes this handler for incoming requests.
CMD ["backend.lambda_handler.handler"]