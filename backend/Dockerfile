FROM python:3.11-alpine3.22

WORKDIR /app

COPY  requirements.txt .

RUN pip install -r requirements.txt

COPY . .

ENV DEBUG=False

EXPOSE 8000

CMD [ "python3", "manage.py", "runserver", "0.0.0.0:8000" ]