"""
AppointEase - Client Appointment Booking System
Python/Flask Backend
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import uuid
from datetime import datetime, date

app = Flask(__name__)
CORS(app)

# ===================== IN-MEMORY DATABASE =====================
clients = [
    {"id": "c1", "name": "Aisha Sharma", "email": "aisha@email.com", "phone": "9876543210"},
    {"id": "c2", "name": "Ravi Mehta",   "email": "ravi@email.com",  "phone": "9123456789"},
]

services = [
    {"id": "s1", "name": "General Consultation", "duration": 30,  "fee": 500},
    {"id": "s2", "name": "Follow-up Visit",       "duration": 20,  "fee": 300},
    {"id": "s3", "name": "Specialist Review",     "duration": 60,  "fee": 1200},
]

appointments = [
    {
        "id": "a1", "clientId": "c1", "serviceId": "s1",
        "date": "2025-05-10", "time": "10:00",
        "status": "confirmed", "notes": "First visit",
        "createdAt": datetime.now().isoformat()
    }
]


# ===================== HELPERS =====================
def is_valid_date(d):
    try:
        datetime.strptime(d, "%Y-%m-%d")
        return True
    except (ValueError, TypeError):
        return False

def is_valid_time(t):
    import re
    return bool(re.match(r"^\d{2}:\d{2}$", t or ""))

def is_valid_email(e):
    import re
    return bool(re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", e or ""))

def check_conflict(appt_date, appt_time, service_id, exclude_id=None):
    svc = next((s for s in services if s["id"] == service_id), None)
    if not svc:
        return False
    start = datetime.strptime(f"{appt_date}T{appt_time}", "%Y-%m-%dT%H:%M")
    end = datetime(start.year, start.month, start.day,
                   start.hour, start.minute + svc["duration"] // 60,
                   start.second)
    from datetime import timedelta
    end = start + timedelta(minutes=svc["duration"])

    for a in appointments:
        if a["id"] == exclude_id or a["status"] == "cancelled":
            continue
        if a["date"] != appt_date:
            continue
        a_start = datetime.strptime(f"{a['date']}T{a['time']}", "%Y-%m-%dT%H:%M")
        a_svc = next((s for s in services if s["id"] == a["serviceId"]), None)
        a_dur = a_svc["duration"] if a_svc else 30
        a_end = a_start + timedelta(minutes=a_dur)
        if start < a_end and end > a_start:
            return True
    return False

def ok(data, message=None, status=200):
    resp = {"success": True, "data": data}
    if message:
        resp["message"] = message
    return jsonify(resp), status

def err(message, status=400):
    return jsonify({"success": False, "message": message}), status

def enrich_appointment(a):
    return {
        **a,
        "client":  next((c for c in clients  if c["id"] == a["clientId"]),  None),
        "service": next((s for s in services if s["id"] == a["serviceId"]), None),
    }


# ===================== CLIENT ROUTES =====================
@app.route("/api/clients", methods=["GET"])
def get_clients():
    return ok(clients)

@app.route("/api/clients/<cid>", methods=["GET"])
def get_client(cid):
    client = next((c for c in clients if c["id"] == cid), None)
    if not client:
        return err("Client not found", 404)
    return ok(client)

@app.route("/api/clients", methods=["POST"])
def create_client():
    body = request.get_json() or {}
    name  = body.get("name", "").strip()
    email = body.get("email", "").strip()
    phone = body.get("phone", "").strip()
    if not name or not email or not phone:
        return err("Name, email and phone are required")
    if not is_valid_email(email):
        return err("Invalid email format")
    if any(c["email"] == email for c in clients):
        return err("Email already registered", 409)
    client = {"id": str(uuid.uuid4()), "name": name, "email": email, "phone": phone}
    clients.append(client)
    return ok(client, "Client registered successfully", 201)

@app.route("/api/clients/<cid>", methods=["PUT"])
def update_client(cid):
    idx = next((i for i, c in enumerate(clients) if c["id"] == cid), None)
    if idx is None:
        return err("Client not found", 404)
    body = request.get_json() or {}
    clients[idx] = {**clients[idx], **body, "id": clients[idx]["id"]}
    return ok(clients[idx])

@app.route("/api/clients/<cid>", methods=["DELETE"])
def delete_client(cid):
    global clients
    clients = [c for c in clients if c["id"] != cid]
    return ok(None, "Client deleted")


# ===================== SERVICE ROUTES =====================
@app.route("/api/services", methods=["GET"])
def get_services():
    return ok(services)


# ===================== APPOINTMENT ROUTES =====================
@app.route("/api/appointments", methods=["GET"])
def get_appointments():
    status    = request.args.get("status")
    appt_date = request.args.get("date")
    client_id = request.args.get("clientId")
    result = list(appointments)
    if status:    result = [a for a in result if a["status"] == status]
    if appt_date: result = [a for a in result if a["date"] == appt_date]
    if client_id: result = [a for a in result if a["clientId"] == client_id]
    return ok([enrich_appointment(a) for a in result])

@app.route("/api/appointments/<aid>", methods=["GET"])
def get_appointment(aid):
    appt = next((a for a in appointments if a["id"] == aid), None)
    if not appt:
        return err("Appointment not found", 404)
    return ok(enrich_appointment(appt))

@app.route("/api/appointments", methods=["POST"])
def create_appointment():
    body = request.get_json() or {}
    client_id  = body.get("clientId")
    service_id = body.get("serviceId")
    appt_date  = body.get("date")
    appt_time  = body.get("time")
    notes      = body.get("notes", "")

    if not all([client_id, service_id, appt_date, appt_time]):
        return err("clientId, serviceId, date, time are required")
    if not is_valid_date(appt_date):
        return err("Invalid date format (YYYY-MM-DD)")
    if not is_valid_time(appt_time):
        return err("Invalid time format (HH:MM)")
    if not any(c["id"] == client_id for c in clients):
        return err("Client not found", 404)
    if not any(s["id"] == service_id for s in services):
        return err("Service not found", 404)
    if check_conflict(appt_date, appt_time, service_id):
        return err("Time slot already booked", 409)

    appt = {
        "id": str(uuid.uuid4()),
        "clientId": client_id, "serviceId": service_id,
        "date": appt_date, "time": appt_time,
        "notes": notes, "status": "confirmed",
        "createdAt": datetime.now().isoformat()
    }
    appointments.append(appt)
    return ok(appt, "Appointment booked successfully", 201)

@app.route("/api/appointments/<aid>", methods=["PUT"])
def update_appointment(aid):
    idx = next((i for i, a in enumerate(appointments) if a["id"] == aid), None)
    if idx is None:
        return err("Appointment not found", 404)
    body = request.get_json() or {}
    new_date = body.get("date", appointments[idx]["date"])
    new_time = body.get("time", appointments[idx]["time"])
    new_svc  = body.get("serviceId", appointments[idx]["serviceId"])
    if "date" in body and not is_valid_date(new_date):
        return err("Invalid date")
    if check_conflict(new_date, new_time, new_svc, aid):
        return err("Time slot conflict", 409)
    appointments[idx] = {**appointments[idx], **body, "id": appointments[idx]["id"]}
    return ok(appointments[idx])

@app.route("/api/appointments/<aid>", methods=["DELETE"])
def cancel_appointment(aid):
    idx = next((i for i, a in enumerate(appointments) if a["id"] == aid), None)
    if idx is None:
        return err("Appointment not found", 404)
    appointments[idx]["status"] = "cancelled"
    return ok(None, "Appointment cancelled")


# ===================== STATS ROUTE =====================
@app.route("/api/stats", methods=["GET"])
def get_stats():
    total     = len(appointments)
    confirmed = sum(1 for a in appointments if a["status"] == "confirmed")
    cancelled = sum(1 for a in appointments if a["status"] == "cancelled")
    today_str = date.today().isoformat()
    today_appt = sum(1 for a in appointments if a["date"] == today_str and a["status"] == "confirmed")
    return ok({
        "total": total,
        "confirmed": confirmed,
        "cancelled": cancelled,
        "todayAppointments": today_appt,
        "totalClients": len(clients)
    })


# ===================== HEALTH CHECK =====================
@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "OK", "uptime": "running"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
