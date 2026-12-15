"""Run against a locally served NEXORA build (see QA_REPORT.md)."""
import os
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

BASE_URL = os.environ.get("NEXORA_TEST_URL", "http://127.0.0.1:4173").rstrip("/")
if urlparse(BASE_URL).hostname not in {"127.0.0.1", "localhost", "::1"}:
    raise SystemExit("Use a local NEXORA server and synthetic data only.")

DEMO_DETAILS = {
    "First name": "Demo",
    "Last name": "Customer",
    "Phone number": "03001234567",
    "City": "Karachi",
    "Province / Region": "Sindh",
    "Postal code": "74200",
}

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("NEXORA_CHROMIUM_PATH"))
    for label, viewport in (
        ("desktop", {"width": 1280, "height": 800}),
        ("mobile-width", {"width": 390, "height": 844}),
    ):
        page = browser.new_page(viewport=viewport, reduced_motion="reduce")
        try:
            origin = urlparse(BASE_URL).netloc
            page.route("**/*", lambda route: (
                route.continue_() if urlparse(route.request.url).netloc == origin else route.abort()
            ))
            page.goto(f"{BASE_URL}/product/pulse-x1")
            page.get_by_role("button", name="Add to bag").click()
            page.goto(f"{BASE_URL}/cart")
            page.get_by_role("link", name="Continue to checkout").click()
            for field, value in DEMO_DETAILS.items():
                page.get_by_label(field, exact=True).fill(value)

            email = page.get_by_label("Email address", exact=True)
            street = page.get_by_label("Street address", exact=True)
            submit = page.get_by_role("button", name="Place demo order")

            # Both are empty; Email is earlier in the form, not in the validator.
            submit.click()
            expect(email).to_have_attribute("aria-invalid", "true")
            expect(street).to_have_attribute("aria-invalid", "true")
            expect(email).to_be_focused(timeout=2000)

            # Correcting Email should move focus to the one remaining error.
            email.fill("demo@example.com")
            submit.click()
            expect(email).to_have_attribute("aria-invalid", "false")
            expect(street).to_be_focused(timeout=2000)

            street.fill("12 Sample Street")
            submit.click()
            expect(page.get_by_text("DEMO CHECKOUT COMPLETE")).to_be_visible()
            page.goto(f"{BASE_URL}/checkout")
            expect(page.get_by_role("heading", name="Nothing to check out yet.")).to_be_visible()
            print(f"{label}: first invalid field, correction, and demo checkout passed")
        finally:
            page.close()
    browser.close()
