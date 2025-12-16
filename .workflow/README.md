# BMAD BMM Workflow System

This directory contains the workflow system configuration and state for the BMAD BMM (Business Model and Method) project.

## Structure

- `config/` - Workflow configuration files
- `state/` - Current workflow state and execution logs
- `artifacts/` - Generated artifacts from workflow executions

## Workflow Initialization

The workflow system has been initialized with the following structure:

### Documentation Directories

- `docs/product-brief/` - Product brief documents
- `docs/prd/` - Product Requirements Documents
- `docs/architecture/` - Architecture documents and diagrams
- `docs/epics-stories/` - Epics and user stories
- `docs/tech-specs/` - Technical specifications
- `docs/ux-design/` - UX design documents and wireframes
- `docs/test-architecture/` - Test architecture and test plans
- `docs/sprints/` - Sprint planning and status documents
- `docs/workflows/` - Workflow execution logs and artifacts
- `docs/sprint-artifacts/` - Sprint artifacts and deliverables

## Usage

Workflows are executed using the BMAD BMM workflow system. Reference specific workflows using:

- `@bmad/bmm/workflows/{workflow-name}` - To activate a specific workflow

## Available Workflows

See `.cursor/rules/bmad/bmm/workflows/` for available workflow definitions.

