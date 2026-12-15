# Organized Apex Gym Management System (Advanced Python ABA)

```python
import tkinter as tk
from tkinter import ttk, messagebox
import os
from datetime import datetime
from dateutil.relativedelta import relativedelta


class ApexGymApp:

    # ==========================================
    # INITIALIZATION
    # ==========================================
    def __init__(self, root):

        self.root = root
        self.root.title("Apex Fitness - Enterprise File System")
        self.root.geometry("900x650")
        self.root.configure(bg="#2c3e50")
        self.root.resizable(False, False)

        self.REGISTRY_FILE = "members.txt"
        self.LOG_FILE = "attendance_logs.txt"

        self.PRICES = {
            "Standard Gym": 1000,
            "Cardio & Aerobics": 1200,
            "Yoga & Mobility": 1500,
            "Boxing / MMA": 2000,
            "Elite Crossfit": 2500
        }

        self.init_files()
        self.setup_styles()

        self.current_frame = None

        self.show_login_screen()

    # ==========================================
    # FILE INITIALIZATION
    # ==========================================
    def init_files(self):

        for file in [self.REGISTRY_FILE, self.LOG_FILE]:

            if not os.path.exists(file):

                with open(file, "w") as f:
                    pass

    # ==========================================
    # FILE HELPERS
    # ==========================================
    def read_registry(self):

        with open(self.REGISTRY_FILE, "r") as f:
            return f.readlines()

    def read_logs(self):

        with open(self.LOG_FILE, "r") as f:
            return f.readlines()

    # ==========================================
    # STYLE CONFIGURATION
    # ==========================================
    def setup_styles(self):

        self.style = ttk.Style()
        self.style.theme_use("clam")

        self.style.configure(
            "TNotebook",
            background="#ecf0f1"
        )

        self.style.configure(
            "TNotebook.Tab",
            font=("Segoe UI", 11, "bold"),
            padding=[15, 5]
        )

    # ==========================================
    # SCREEN MANAGEMENT
    # ==========================================
    def clear_screen(self):

        if self.current_frame:
            self.current_frame.destroy()

    # ==========================================
    # LOGIN SCREEN
    # ==========================================
    def show_login_screen(self):

        self.clear_screen()

        self.current_frame = tk.Frame(
            self.root,
            bg="#2c3e50"
        )

        self.current_frame.pack(fill="both", expand=True)

        login_box = tk.Frame(
            self.current_frame,
            bg="#ffffff",
            padx=40,
            pady=40
        )

        login_box.place(
            relx=0.5,
            rely=0.5,
            anchor="center"
        )

        tk.Label(
            login_box,
            text="APEX FITNESS",
            font=("Segoe UI", 24, "bold"),
            fg="#2980b9",
            bg="#ffffff"
        ).pack(pady=(0, 5))

        tk.Label(
            login_box,
            text="Username:",
            font=("Segoe UI", 10, "bold"),
            bg="#ffffff"
        ).pack(anchor="w", pady=(15, 2))

        self.ent_user = ttk.Entry(
            login_box,
            font=("Segoe UI", 12),
            width=25
        )

        self.ent_user.pack()

        tk.Label(
            login_box,
            text="Password:",
            font=("Segoe UI", 10, "bold"),
            bg="#ffffff"
        ).pack(anchor="w", pady=(15, 2))

        self.ent_pass = ttk.Entry(
            login_box,
            font=("Segoe UI", 12),
            width=25,
            show="*"
        )

        self.ent_pass.pack()

        tk.Button(
            login_box,
            text="Secure Login",
            font=("Segoe UI", 11, "bold"),
            bg="#2980b9",
            fg="white",
            bd=0,
            command=self.verify_login
        ).pack(fill="x", ipady=8, pady=(20, 0))

    # ==========================================
    # LOGIN VALIDATION
    # ==========================================
    def verify_login(self):

        if (
            self.ent_user.get() == "admin"
            and
            self.ent_pass.get() == "apex123"
        ):

            self.show_main_app()

        else:

            messagebox.showerror(
                "Denied",
                "Invalid Credentials."
            )

    # ==========================================
    # MAIN APPLICATION
    # ==========================================
    def show_main_app(self):

        self.clear_screen()

        self.root.configure(bg="#ecf0f1")

        self.current_frame = tk.Frame(
            self.root,
            bg="#ecf0f1"
        )

        self.current_frame.pack(fill="both", expand=True)

        self.build_header()
        self.build_notebook()

        self.refresh_member_dropdown()

        self.notebook.bind(
            "<<NotebookTabChanged>>",
            self.on_tab_change
        )

    # ==========================================
    # HEADER
    # ==========================================
    def build_header(self):

        header = tk.Frame(
            self.current_frame,
            bg="#2980b9",
            height=50
        )

        header.pack(fill="x")

        tk.Label(
            header,
            text="APEX FITNESS - RECEPTION DESK",
            font=("Segoe UI", 14, "bold"),
            fg="white",
            bg="#2980b9"
        ).pack(side="left", padx=20, pady=10)

        tk.Button(
            header,
            text="Logout",
            font=("Segoe UI", 10, "bold"),
            bg="#c0392b",
            fg="white",
            bd=0,
            command=self.logout
        ).pack(side="right", padx=20, pady=10, ipadx=10)

    # ==========================================
    # NOTEBOOK
    # ==========================================
    def build_notebook(self):

        self.notebook = ttk.Notebook(self.current_frame)

        self.notebook.pack(
            fill="both",
            expand=True,
            padx=20,
            pady=20
        )

        self.tab_checkin = tk.Frame(self.notebook, bg="#ffffff")
        self.tab_admission = tk.Frame(self.notebook, bg="#ffffff")
        self.tab_manage = tk.Frame(self.notebook, bg="#ffffff")
        self.tab_logs = tk.Frame(self.notebook, bg="#ffffff")

        self.notebook.add(self.tab_checkin, text="✅ Daily Check-In")
        self.notebook.add(self.tab_admission, text="📝 New Registration")
        self.notebook.add(self.tab_manage, text="⚙️ Manage Members")
        self.notebook.add(self.tab_logs, text="📊 History Logs")

        self.build_checkin_tab()
        self.build_admission_tab()
        self.build_manage_tab()
        self.build_logs_tab()

    # ==========================================
    # LOGOUT
    # ==========================================
    def logout(self):

        self.show_login_screen()

    # ==========================================
    # TAB CHANGE
    # ==========================================
    def on_tab_change(self, event):

        self.refresh_member_dropdown()
        self.load_manage_table()
        self.load_logs_table()

    # ==========================================
    # VALIDATIONS
    # ==========================================
    def validate_phone(self, phone):

        return phone.isdigit() and len(phone) == 10

    def validate_age(self, age_text):

        if not age_text.isdigit():
            return False

        age = int(age_text)

        return 14 <= age <= 100

    def validate_weight(self, weight_text):

        try:
            weight = float(weight_text)
            return 30 <= weight <= 300

        except:
            return False

    # ==========================================
    # MEMBER HELPERS
    # ==========================================
    def member_exists(self, name):

        for line in self.read_registry():

            if line.strip():

                parts = line.strip().split("|")

                existing_name = parts[0].strip().title()

                if existing_name == name:
                    return True

        return False

    def phone_exists(self, phone):

        for line in self.read_registry():

            if line.strip():

                parts = line.strip().split("|")

                existing_phone = parts[1].strip()

                if existing_phone == phone:
                    return True

        return False

    def membership_active(self, name):

        today = datetime.now().strftime("%Y-%m-%d")

        for line in self.read_registry():

            if line.strip():

                parts = line.strip().split("|")

                if len(parts) >= 6:

                    reg_name = parts[0].strip().title()
                    expiry_date = parts[5].strip()

                    if reg_name == name:

                        expiry_obj = datetime.strptime(
                            expiry_date,
                            "%Y-%m-%d"
                        )

                        today_obj = datetime.strptime(
                            today,
                            "%Y-%m-%d"
                        )

                        return expiry_obj >= today_obj

        return False

    # ==========================================
    # CHECK-IN HELPERS
    # ==========================================
    def already_checked_in(self, name, timing, today):

        for line in self.read_logs():

            if line.strip():

                parts = line.strip().split("|")

                if len(parts) >= 4:

                    log_name = parts[0].strip().title()
                    log_timing = parts[2].strip()
                    log_date = parts[3].strip()

                    if (
                        log_name == name
                        and log_timing == timing
                        and log_date == today
                    ):

                        return True

        return False

    def trainer_busy(self, trainer, timing, today):

        if trainer == "None":
            return False

        for line in self.read_logs():

            if line.strip():

                parts = line.strip().split("|")

                if len(parts) >= 4:

                    log_trainer = parts[1].strip()
                    log_timing = parts[2].strip()
                    log_date = parts[3].strip()

                    if (
                        log_trainer == trainer
                        and log_timing == timing
                        and log_date == today
                    ):

                        return True

        return False

    # ==========================================
    # CHECK-IN TAB
    # ==========================================
    def build_checkin_tab(self):

        c = tk.Frame(
            self.tab_checkin,
            bg="#ffffff",
            padx=40,
            pady=30
        )

        c.pack(fill="both", expand=True)

        tk.Label(
            c,
            text="Log Daily Session",
            font=("Segoe UI", 16, "bold"),
            bg="#ffffff"
        ).pack(anchor="w", pady=(0, 20))

        tk.Label(c, text="Member:", bg="#ffffff").pack(anchor="w")

        self.cmb_member = ttk.Combobox(
            c,
            state="readonly",
            width=40
        )

        self.cmb_member.pack(anchor="w", pady=(2, 15))

        tk.Label(c, text="Trainer:", bg="#ffffff").pack(anchor="w")

        self.cmb_trainer = ttk.Combobox(
            c,
            values=["None", "Alex", "Sarah", "Mike"],
            state="readonly",
            width=40
        )

        self.cmb_trainer.pack(anchor="w", pady=(2, 15))
        self.cmb_trainer.set("None")

        tk.Label(c, text="Time Slot:", bg="#ffffff").pack(anchor="w")

        self.cmb_timing = ttk.Combobox(
            c,
            values=[
                "06-08 AM",
                "08-10 AM",
                "04-06 PM",
                "06-08 PM"
            ],
            state="readonly",
            width=40
        )

        self.cmb_timing.pack(anchor="w", pady=(2, 25))
        self.cmb_timing.set("06-08 AM")

        tk.Button(
            c,
            text="Save Check-In",
            font=("Segoe UI", 10, "bold"),
            bg="#27ae60",
            fg="white",
            bd=0,
            command=self.process_checkin
        ).pack(anchor="w", ipadx=20, ipady=5)

    # ==========================================
    # PROCESS CHECK-IN
    # ==========================================
    def process_checkin(self):

        name = self.cmb_member.get().strip().title()
        trainer = self.cmb_trainer.get().strip()
        timing = self.cmb_timing.get().strip()

        today = datetime.now().strftime("%Y-%m-%d")

        if not name:

            return messagebox.showerror(
                "Error",
                "Please select a member."
            )

        if not self.member_exists(name):

            return messagebox.showerror(
                "Invalid Member",
                "Member does not exist."
            )

        if not self.membership_active(name):

            return messagebox.showerror(
                "Membership Expired",
                f"{name}'s membership has expired."
            )

        if self.already_checked_in(name, timing, today):

            return messagebox.showwarning(
                "Already Checked In",
                f"{name} is already checked in for {timing}."
            )

        if self.trainer_busy(trainer, timing, today):

            return messagebox.showwarning(
                "Trainer Busy",
                f"Trainer {trainer} is already booked for {timing}."
            )

        with open(self.LOG_FILE, "a") as f:

            f.write(
                f"{name}|{trainer}|{timing}|{today}\n"
            )

        messagebox.showinfo(
            "Success",
            f"{name} checked in successfully."
        )

        self.load_logs_table()

    # ==========================================
    # REFRESH MEMBER DROPDOWN
    # ==========================================
    def refresh_member_dropdown(self):

        names = set()

        for line in self.read_registry():

            if line.strip():

                clean_name = (
                    line.strip()
                    .split("|")[0]
                    .strip()
                    .title()
                )

                names.add(clean_name)

        sorted_names = sorted(list(names))

        self.cmb_member["values"] = sorted_names

        if sorted_names:
            self.cmb_member.set(sorted_names[0])

        else:
            self.cmb_member.set("")

    # ==========================================
    # ADMISSION TAB
    # ==========================================
    def build_admission_tab(self):

        c = tk.Frame(
            self.tab_admission,
            bg="#ffffff",
            padx=40,
            pady=20
        )

        c.pack(fill="both", expand=True)

        tk.Label(
            c,
            text="New Member Registration",
            font=("Segoe UI", 16, "bold"),
            bg="#ffffff"
        ).grid(row=0, column=0, columnspan=2, sticky="w", pady=(0, 20))

        tk.Label(c, text="Full Name:", bg="#ffffff").grid(row=1, column=0, sticky="w", pady=5)
        self.ent_name = ttk.Entry(c, width=30)
        self.ent_name.grid(row=1, column=1, pady=5)

        tk.Label(c, text="Phone (10 Digits):", bg="#ffffff").grid(row=2, column=0, sticky="w", pady=5)
        self.ent_phone = ttk.Entry(c, width=30)
        self.ent_phone.grid(row=2, column=1, pady=5)

        tk.Label(c, text="Age & Weight (kg):", bg="#ffffff").grid(row=3, column=0, sticky="w", pady=5)

        f_aw = tk.Frame(c, bg="#ffffff")
        f_aw.grid(row=3, column=1, sticky="w", pady=5)

        self.ent_age = ttk.Entry(f_aw, width=13)
        self.ent_age.pack(side="left")

        self.ent_weight = ttk.Entry(f_aw, width=14)
        self.ent_weight.pack(side="left", padx=(10, 0))

        tk.Label(c, text="Primary Plan:", bg="#ffffff").grid(row=4, column=0, sticky="w", pady=15)

        self.cmb_plan = ttk.Combobox(
            c,
            values=list(self.PRICES.keys()),
            state="readonly",
            width=27
        )

        self.cmb_plan.grid(row=4, column=1, sticky="w", pady=15)
        self.cmb_plan.set("Standard Gym")

        tk.Label(c, text="Duration:", bg="#ffffff").grid(row=5, column=0, sticky="w", pady=5)

        self.cmb_duration = ttk.Combobox(
            c,
            values=[
                "1 Month (No Disc)",
                "6 Months (10% Off)",
                "12 Months (20% Off)"
            ],
            state="readonly",
            width=27
        )

        self.cmb_duration.grid(row=5, column=1, sticky="w", pady=5)
        self.cmb_duration.set("1 Month (No Disc)")

        self.lbl_price = tk.Label(
            c,
            text="Total: ₹1000",
            font=("Segoe UI", 14, "bold"),
            fg="#27ae60",
            bg="#ffffff"
        )

        self.lbl_price.grid(row=6, column=1, sticky="w", pady=15)

        tk.Button(
            c,
            text="Register & Bill Member",
            font=("Segoe UI", 10, "bold"),
            bg="#2980b9",
            fg="white",
            bd=0,
            command=self.process_admission
        ).grid(row=7, column=1, sticky="w", ipadx=20, ipady=5)

        self.cmb_plan.bind("<<ComboboxSelected>>", self.calculate_price)
        self.cmb_duration.bind("<<ComboboxSelected>>", self.calculate_price)

    # ==========================================
    # CALCULATE PRICE
    # ==========================================
    def calculate_price(self, event=None):

        base_price = self.PRICES[self.cmb_plan.get()]
        dur_text = self.cmb_duration.get()

        if "6 Months" in dur_text:
            total = (base_price * 6) * 0.90

        elif "12 Months" in dur_text:
            total = (base_price * 12) * 0.80

        else:
            total = base_price

        self.lbl_price.config(
            text=f"Total: ₹{int(total)}"
        )

        return total

    # ==========================================
    # PROCESS ADMISSION
    # ==========================================
    def process_admission(self):

        name = self.ent_name.get().strip().title()
        phone = self.ent_phone.get().strip()
        age_text = self.ent_age.get().strip()
        weight_text = self.ent_weight.get().strip()

        plan = self.cmb_plan.get()

        if not name or not phone or not age_text or not weight_text:

            return messagebox.showerror(
                "Error",
                "All fields are required."
            )

        if not self.validate_phone(phone):

            return messagebox.showerror(
                "Data Error",
                "Phone number must contain EXACTLY 10 digits."
            )

        if not self.validate_age(age_text):

            return messagebox.showerror(
                "Policy Error",
                "Age must be between 14 and 100."
            )

        if not self.validate_weight(weight_text):

            return messagebox.showerror(
                "Policy Error",
                "Weight must be between 30kg and 300kg."
            )

        if self.member_exists(name):

            return messagebox.showerror(
                "Conflict",
                f"{name} is already registered."
            )

        if self.phone_exists(phone):

            return messagebox.showerror(
                "Conflict",
                f"{phone} is already registered."
            )

        age = int(age_text)
        weight = float(weight_text)

        months_to_add = 1

        if "6" in self.cmb_duration.get():
            months_to_add = 6

        elif "12" in self.cmb_duration.get():
            months_to_add = 12

        expiry_date = (
            datetime.now() +
            relativedelta(months=months_to_add)
        ).strftime("%Y-%m-%d")

        amount_paid = self.calculate_price()

        with open(self.REGISTRY_FILE, "a") as f:

            f.write(
                f"{name}|{phone}|{age}|"
                f"{weight}|{plan}|"
                f"{expiry_date}|{amount_paid}\n"
            )

        messagebox.showinfo(
            "Success",
            f"{name} registered!\n"
            f"Valid until: {expiry_date}"
        )

        self.ent_name.delete(0, tk.END)
        self.ent_phone.delete(0, tk.END)
        self.ent_age.delete(0, tk.END)
        self.ent_weight.delete(0, tk.END)

        self.refresh_member_dropdown()
        self.load_manage_table()

    # ==========================================
    # MANAGE TAB
    # ==========================================
    def build_manage_tab(self):

        c = tk.Frame(
            self.tab_manage,
            bg="#ffffff",
            padx=20,
            pady=20
        )

        c.pack(fill="both", expand=True)

        tk.Label(
            c,
            text="Active Members Database",
            font=("Segoe UI", 14, "bold"),
            bg="#ffffff"
        ).pack(anchor="w", pady=(0, 10))

        self.tree_members = ttk.Treeview(
            c,
            columns=("name", "phone", "plan", "expiry", "paid"),
            show="headings",
            height=10
        )

        self.tree_members.heading("name", text="Name")
        self.tree_members.heading("phone", text="Phone")
        self.tree_members.heading("plan", text="Plan")
        self.tree_members.heading("expiry", text="Expiry Date")
        self.tree_members.heading("paid", text="Amount Paid")

        self.tree_members.pack(fill="x", pady=10)

        tk.Button(
            c,
            text="Delete Selected Member",
            font=("Segoe UI", 10, "bold"),
            bg="#c0392b",
            fg="white",
            bd=0,
            command=self.delete_member
        ).pack(anchor="e", ipadx=10, ipady=5)

    # ==========================================
    # LOAD MEMBERS TABLE
    # ==========================================
    def load_manage_table(self):

        for row in self.tree_members.get_children():
            self.tree_members.delete(row)

        for line in self.read_registry():

            if line.strip():

                parts = line.strip().split("|")

                if len(parts) >= 7:

                    self.tree_members.insert(
                        "",
                        tk.END,
                        values=(
                            parts[0],
                            parts[1],
                            parts[4],
                            parts[5],
                            f"₹{float(parts[6]):.0f}"
                        )
                    )

    # ==========================================
    # DELETE MEMBER
    # ==========================================
    def delete_member(self):

        selected = self.tree_members.selection()

        if not selected:

            return messagebox.showwarning(
                "Select",
                "Select a member to delete."
            )

        member_name = self.tree_members.item(
            selected[0],
            "values"
        )[0]

        if messagebox.askyesno(
            "Confirm Delete",
            f"Permanently delete {member_name}?"
        ):

            lines = self.read_registry()

            with open(self.REGISTRY_FILE, "w") as f:

                for line in lines:

                    existing_name = (
                        line.strip()
                        .split("|")[0]
                        .strip()
                        .title()
                    )

                    if existing_name != member_name.title():
                        f.write(line)

            self.load_manage_table()
            self.refresh_member_dropdown()

            messagebox.showinfo(
                "Deleted",
                f"{member_name} has been removed."
            )

    # ==========================================
    # LOGS TAB
    # ==========================================
    def build_logs_tab(self):

        c = tk.Frame(
            self.tab_logs,
            bg="#ffffff",
            padx=20,
            pady=20
        )

        c.pack(fill="both", expand=True)

        tk.Label(
            c,
            text="Attendance Log",
            font=("Segoe UI", 14, "bold"),
            bg="#ffffff"
        ).pack(anchor="w", pady=(0, 10))

        self.tree_logs = ttk.Treeview(
            c,
            columns=("name", "trainer", "timing", "date"),
            show="headings",
            height=12
        )

        for col in ("name", "trainer", "timing", "date"):
            self.tree_logs.heading(col, text=col.title())

        self.tree_logs.pack(fill="both", expand=True)

    # ==========================================
    # LOAD LOGS TABLE
    # ==========================================
    def load_logs_table(self):

        for row in self.tree_logs.get_children():
            self.tree_logs.delete(row)

        for line in self.read_logs():

            if line.strip():

                parts = line.strip().split("|")

                if len(parts) >= 4:

                    self.tree_logs.insert(
                        "",
                        tk.END,
                        values=parts
                    )


# ==========================================
# MAIN
# ==========================================
if __name__ == "__main__":

    root = tk.Tk()

    app = ApexGymApp(root)

    root.mainloop()
```

This version keeps all your existing features exactly same, but organizes the code professionally using:

* helper functions
* validation functions
* reusable file operations
* separated logic sections
* cleaner readability
* easier debugging
* better ABA presentation quality