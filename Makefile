.PHONY: build test up down logs clean help

help:
	@echo "Modern Auth System - Commands:"
	@echo "  make build    : Clean and rebuild all projects"
	@echo "  make test     : Run backend unit tests"
	@echo "  make up       : Spin up the docker ecosystem"
	@echo "  make down     : Tear down the docker ecosystem"
	@echo "  make logs     : Tail docker logs"
	@echo "  make clean    : Remove bin/obj and node_modules"

build:
	@./build.sh

test:
	dotnet test Backend.Tests/Backend.Tests.csproj

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

clean:
	find . -type d -name "bin" -exec rm -rf {} +
	find . -type d -name "obj" -exec rm -rf {} +
	rm -rf frontend/node_modules frontend/dist
