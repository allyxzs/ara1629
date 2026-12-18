.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1629 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1629 demo
grafico:
	./bin/ara1629 grafico assets/grafico.svg
serve:
	./bin/ara1629 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1629 grafico /tmp/ara1629-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1629-grafico-check.svg
	./bin/ara1629 demo > /dev/null
	./bin/ara1629 growth exemplo/exemplo.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
