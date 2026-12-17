.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1039 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1039 demo

grafico:
	./bin/ara1039 grafico assets/grafico.svg

serve:
	./bin/ara1039 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1039 grafico /tmp/ara1039-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1039-grafico-check.svg
	./bin/ara1039 demo > /dev/null
	./bin/ara1039 simulate exemplo/exemplo.json > /dev/null

clean:
	rm -rf node_modules dist
