setup:
	python -m venv venv && source venv/bin/activate && pip install -r requirements.txt

run:
	python job_processor.py

test:
	python -m pytest tests/ -v

docker-build:
	docker-compose build

docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

.PHONY: setup run test docker-build docker-up docker-down
