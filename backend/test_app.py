"""
AppointEase - Backend Test Suite (Python)
Run: python test_app.py
Requires the Flask server to be running on port 5000.
"""

import requests
import sys

BASE = "http://localhost:5000/api"
PASS = 0
FAIL = 0

def test(name, condition):
    global PASS, FAIL
    if condition:
        print(f"  ✅ {name}")
        PASS += 1
    else:
        print(f"  ❌ {name}")
        FAIL += 1

def run():
    print("\n=== AppointEase Test Suite ===\n")

    # Health
    r = requests.get("http://localhost:5000/health")
    test("Health check", r.status_code == 200)

    # Clients
    print("\n--- Clients ---")
    r = requests.get(f"{BASE}/clients")
    test("GET /clients returns 200", r.status_code == 200)
    test("GET /clients returns list", isinstance(r.json()["data"], list))

    r = requests.post(f"{BASE}/clients", json={"name": "Test User", "email": "test@test.com", "phone": "1234567890"})
    test("POST /clients creates client", r.status_code == 201)
    cid = r.json()["data"]["id"]

    r = requests.post(f"{BASE}/clients", json={"name": "Dup", "email": "test@test.com", "phone": "000"})
    test("POST /clients duplicate email → 409", r.status_code == 409)

    r = requests.post(f"{BASE}/clients", json={"name": "Bad"})
    test("POST /clients missing fields → 400", r.status_code == 400)

    r = requests.get(f"{BASE}/clients/{cid}")
    test("GET /clients/:id returns client", r.status_code == 200)

    r = requests.get(f"{BASE}/clients/nonexistent")
    test("GET /clients/nonexistent → 404", r.status_code == 404)

    # Services
    print("\n--- Services ---")
    r = requests.get(f"{BASE}/services")
    test("GET /services returns 200", r.status_code == 200)
    services = r.json()["data"]
    test("GET /services returns list", len(services) > 0)
    sid = services[0]["id"]

    # Appointments
    print("\n--- Appointments ---")
    r = requests.get(f"{BASE}/appointments")
    test("GET /appointments returns 200", r.status_code == 200)

    r = requests.post(f"{BASE}/appointments", json={
        "clientId": cid, "serviceId": sid,
        "date": "2025-12-01", "time": "09:00", "notes": "Test booking"
    })
    test("POST /appointments creates appointment", r.status_code == 201)
    aid = r.json()["data"]["id"]

    r = requests.post(f"{BASE}/appointments", json={
        "clientId": cid, "serviceId": sid,
        "date": "2025-12-01", "time": "09:00"
    })
    test("POST /appointments duplicate slot → 409", r.status_code == 409)

    r = requests.post(f"{BASE}/appointments", json={"clientId": cid})
    test("POST /appointments missing fields → 400", r.status_code == 400)

    r = requests.post(f"{BASE}/appointments", json={
        "clientId": cid, "serviceId": sid, "date": "bad-date", "time": "09:00"
    })
    test("POST /appointments invalid date → 400", r.status_code == 400)

    r = requests.get(f"{BASE}/appointments/{aid}")
    test("GET /appointments/:id returns enriched data", r.status_code == 200 and "client" in r.json()["data"])

    r = requests.delete(f"{BASE}/appointments/{aid}")
    test("DELETE /appointments/:id cancels appointment", r.status_code == 200)

    r = requests.get(f"{BASE}/appointments/{aid}")
    test("Cancelled appointment has status=cancelled", r.json()["data"]["status"] == "cancelled")

    # Stats
    print("\n--- Stats ---")
    r = requests.get(f"{BASE}/stats")
    test("GET /stats returns 200", r.status_code == 200)
    data = r.json()["data"]
    test("Stats has required fields", all(k in data for k in ["total", "confirmed", "cancelled", "totalClients"]))

    # Cleanup
    requests.delete(f"{BASE}/clients/{cid}")

    print(f"\n=== Results: {PASS} passed, {FAIL} failed ===\n")
    return FAIL == 0

if __name__ == "__main__":
    try:
        success = run()
        sys.exit(0 if success else 1)
    except requests.ConnectionError:
        print("❌ Cannot connect to server. Make sure it's running: python app.py")
        sys.exit(1)
