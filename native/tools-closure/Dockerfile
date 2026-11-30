# Supply an approved python image digest, e.g. via --build-arg PYTHON_BASE=...
# No default mutable tag; resolve a supported image in your own environment.
ARG PYTHON_BASE
FROM ${PYTHON_BASE}
WORKDIR /app
COPY contracts.py engineer.py ./
USER 65532:65532
ENTRYPOINT ["python", "engineer.py"]
# Mount readable input and a writable output directory for this UID.
