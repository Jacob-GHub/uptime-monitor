from sqlalchemy import Select
from models import Website
from datetime import datetime, timedelta, timezone
from database import SessionLocal
from services.monitoring import monitor_website
import time


def run_scheduler():
    while True:
        with SessionLocal() as db:
            current_time = datetime.now(timezone.utc)
            stmt = Select(Website).where(Website.next_check_at <= current_time)
            websites = db.scalars(stmt).all()

            for website in websites:
                monitor_website(website, db)
                website.next_check_at = current_time + timedelta(
                    seconds=website.monitoring_interval
                )
                db.commit()

        time.sleep(5)


if __name__ == "__main__":
    run_scheduler()
