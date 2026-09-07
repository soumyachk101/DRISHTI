#!/usr/bin/env python3
"""
Drishti v0.2 — Setup Alembic for database migrations.
Run: cd server && python setup_alembic.py
"""
from __future__ import annotations

import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ALEMBIC_DIR = os.path.join(BASE_DIR, "alembic")

ENV_PY = '''"""Alembic environment configuration for Drishti."""
from __future__ import annotations
import os
import sys
from logging.config import fileConfig

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from alembic import context
from sqlalchemy import engine_from_config, pool

from app.db import DATABASE_URL
from app.models import (
 Account, ApiKey, Asset, AuditLog, AttackPath,
 BillingInvoice, Evidence, FeatureFlag, Finding,
 IpAddress, License, Permission, Policy, Remediation,
 RemediationStep, Role, RolePermission, Session,
 Subscription, ThreatIntel, UrlAnalysis, User,
 UserRole, Vulnerability, Webhook, WebhookDelivery,
)
from app.db import Base

config = context.config
if config.config_file_name is not None:
 fileConfig(config.config_file_name)

config.set_main_option("sqlalchemy.url", DATABASE_URL)
target_metadata = Base.metadata


def run_migrations_offline() -> None:
 url = config.get_main_option("sqlalchemy.url")
 context.configure(url=url, target_metadata=target_metadata, literal_binds=True, dialect_opts={"paramstyle": "named"})
 with context.begin_transaction():
 context.run_migrations()


def run_migrations_online() -> None:
 connectable = engine_from_config(config.get_section(config.config_ini_section, {}), prefix="sqlalchemy.", poolclass=pool.NullPool)
 with connectable.connect() as connection:
 context.configure(connection=connection, target_metadata=target_metadata)
 with context.begin_transaction():
 context.run_migrations()


if context.is_offline_mode():
 run_migrations_offline()
else:
 run_migrations_online()
'''

SCRIPT_PY = '''"""${message}

Revision ID: ${up_revision}
Revises: ${down_revision | comma,n}
Create Date: ${create_date}
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa


revision: str = ${repr(up_revision)}
down_revision: Union[str, None] = ${repr(down_revision)}
branch_labels: Union[str, Sequence[str], None] = ${repr(branch_labels)}
depends_on: Union[str, Sequence[str], None] = ${repr(depends_on)}


def upgrade() -> None:
 ${upgrades if upgrades else "pass"}


def downgrade() -> None:
 ${downgrades if downgrades else "pass"}
'''


ALEMBIC_INI = """[alembic]
script_location = alembic
sqlalchemy.url = driver://user:pass@localhost/dbname

[post_write_hooks]
hooks = format_sql
typechap = string
log_level = info

[loggers]
keys = root,sqlalchemy,alembic

[handlers]
keys = console

[formatters]
keys = generic

[logger_root]
level = WARN
handlers = console

[logger_sqlalchemy]
level = WARN
handlers =
qualname = sqlalchemy.engine

[logger_alembic]
level = INFO
handlers =
qualname = alembic

[handler_console]
class = StreamHandler
args = (sys.stderr,)
level = NOTSET
formatter = generic

[formatter_generic]
format = %(levelname)-5.5s [%(name)s] %(message)s
datefmt = %H:%M:%S
"""


def main():
 os.makedirs(ALEMBIC_DIR, exist_ok=True)
 versions = os.path.join(ALEMBIC_DIR, "versions")
 os.makedirs(versions, exist_ok=True)

 with open(os.path.join(ALEMBIC_DIR, "env.py"), "w") as f:
 f.write(ENV_PY)

 with open(os.path.join(ALEMBIC_DIR, "script.py.mako"), "w") as f:
 f.write(SCRIPT_PY)

 with open(os.path.join(BASE_DIR, "alembic.ini"), "w") as f:
 f.write(ALEMBIC_INI)

 print("Alembic initialized successfully!")
 print("Next steps:")
 print(" 1. Edit alembic.ini and set your DATABASE_URL")
 print(" 2. Run: alembic revision --autogenerate -m 'init'")
 print(" 3. Run: alembic upgrade head")


if __name__ == "__main__":
 main()
