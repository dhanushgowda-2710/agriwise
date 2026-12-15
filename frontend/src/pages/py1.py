import tkinter as tk
from tkinter import messagebox, simpledialog

# -------- Parent Class --------
class Account:
    def __init__(self):
        self.account_number = 0
        self.account_holder_name = ""
        self.balance = 0.0
        self.pin = 0

    def check_pin(self, entered_pin):
        return entered_pin == self.pin

    def deposit(self, amount):
        if amount > 0:
            self.balance += amount

    def withdraw(self, amount):
        if 0 < amount <= self.balance:
            self.balance -= amount
            return True
        return False

# -------- Child Class --------
class UserAccount(Account):
    def __init__(self):
        super().__init__()
        self.transactions = []  # Python lists grow dynamically, but we cap it at 5
        
    def add_transaction(self, msg):
        if len(self.transactions) < 5:
            self.transactions.append(msg)
        else:
            self.transactions.pop(0)  # Remove oldest transaction
            self.transactions.append(msg)

    def get_transactions(self):
        if not self.transactions:
            return "No transactions yet."
        
        sb = []
        for i, trans in enumerate(self.transactions):
            sb.append(f"{i + 1}. {trans}\n")
        return "".join(sb)

# -------- GUI Class --------
class BankGUI:
    def __init__(self):
        self.accounts = [None] * 10
        self.total_accounts = 0
        self.current_user = -1

        # Setup main window
        self.root = tk.Tk()
        self.root.title("Bank Management System")
        self.root.geometry("600x450")
        
        # XL Font Configuration
        xl_font = ("Arial", 14, "bold")
        title_font = ("Arial", 20, "bold")

        # -------- Top Panel (Title & Auth Buttons) --------
        north_panel = tk.Frame(self.root)
        north_panel.pack(side=tk.TOP, fill=tk.X, padx=10, pady=10)

        title_label = tk.Label(north_panel, text="Bank Management System", font=title_font)
        title_label.pack(side=tk.LEFT, pady=10)

        top_right = tk.Frame(north_panel)
        top_right.pack(side=tk.RIGHT)

        self.login_btn = tk.Button(top_right, text="Login", command=self.login_action, font=("Arial", 11, "bold"))
        self.login_btn.pack(side=tk.LEFT, padx=2)

        self.logout_btn = tk.Button(top_right, text="Logout", command=self.logout_action, font=("Arial", 11, "bold"))
        self.logout_btn.pack(side=tk.LEFT, padx=2)

        # -------- Center Panel (Grid Layout for Actions) --------
        center_panel = tk.Frame(self.root)
        center_panel.pack(side=tk.TOP, expand=True, fill=tk.BOTH, padx=15, pady=15)

        # Configure 3x2 Grid weights for even spacing
        center_panel.grid_rowconfigure(0, weight=1)
        center_panel.grid_rowconfigure(1, weight=1)
        center_panel.grid_rowconfigure(2, weight=1)
        center_panel.grid_columnconfigure(0, weight=1)
        center_panel.grid_columnconfigure(1, weight=1)

        # Creating individual buttons and assigning commands
        create_btn = tk.Button(center_panel, text="Create Account", font=xl_font, command=self.create_account_action)
        create_btn.grid(row=0, column=0, sticky="nsew", padx=5, pady=5)

        deposit_btn = tk.Button(center_panel, text="Deposit", font=xl_font, command=self.deposit_action)
        deposit_btn.grid(row=0, column=1, sticky="nsew", padx=5, pady=5)

        withdraw_btn = tk.Button(center_panel, text="Withdraw", font=xl_font, command=self.withdraw_action)
        withdraw_btn.grid(row=1, column=0, sticky="nsew", padx=5, pady=5)

        balance_btn = tk.Button(center_panel, text="Check Balance", font=xl_font, command=self.balance_action)
        balance_btn.grid(row=1, column=1, sticky="nsew", padx=5, pady=5)

        details_btn = tk.Button(center_panel, text="Account Details", font=xl_font, command=self.details_action)
        details_btn.grid(row=2, column=0, sticky="nsew", padx=5, pady=5)

        trans_btn = tk.Button(center_panel, text="Transaction History", font=xl_font, command=self.trans_action)
        trans_btn.grid(row=2, column=1, sticky="nsew", padx=5, pady=5)

    def run(self):
        # Run the GUI loop
        self.root.mainloop()

    # -------- Action Implementations --------
    def create_account_action(self):
        if self.total_accounts >= 10:
            messagebox.showerror("Error", "Account limit reached!", parent=self.root)
            return

        try:
            # 1. Account Number & Length Validation
            acc_num = simpledialog.askinteger("Input", "Account Number (9 to 18 digits)", parent=self.root)
            if acc_num is None: return
            
            # Check length by converting the integer to a string temporarily 
            if not (9 <= len(str(acc_num)) <= 18):
                messagebox.showerror("Error", "Account number must be between 9 and 18 digits long!", parent=self.root)
                return
            
            # 2. Account Name & Validation
            name = simpledialog.askstring("Input", "Account Holder Name", parent=self.root)
            if name is None: return
            
            # Check if name contains only letters (allowing spaces between names)
            if not name.strip().replace(" ", "").isalpha():
                messagebox.showerror("Error", "Name must contain only alphabetic characters!", parent=self.root)
                return

            # 3. Balance & Validation
            bal = simpledialog.askfloat("Input", "Initial Balance", parent=self.root)
            if bal is None: return
            
            # Check if balance is greater than zero
            if bal <= 0:
                messagebox.showerror("Error", "Initial balance must be greater than zero!", parent=self.root)
                return

            # 4. PIN code
            pin_code = simpledialog.askinteger("Input", "Set PIN", parent=self.root)
            if pin_code is None: return

            # Create and populate the account
            acc = UserAccount()
            acc.account_number = acc_num
            acc.account_holder_name = name
            acc.balance = bal
            acc.pin = pin_code
            acc.add_transaction(f"Account created with balance: {acc.balance}")

            self.accounts[self.total_accounts] = acc
            self.total_accounts += 1

            messagebox.showinfo("Success", "Account Created Successfully!", parent=self.root)

        except ValueError:
            messagebox.showerror("Error", "Invalid Input Format!", parent=self.root)

    def login_action(self):
        try:
            acc_no = simpledialog.askinteger("Input", "Account Number", parent=self.root)
            if acc_no is None: return
            
            pin_code = simpledialog.askinteger("Input", "PIN", parent=self.root)
            if pin_code is None: return

            for i in range(self.total_accounts):
                if self.accounts[i].account_number == acc_no and self.accounts[i].check_pin(pin_code):
                    self.current_user = i
                    messagebox.showinfo("Success", "Login Successful!", parent=self.root)
                    return
            
            messagebox.showerror("Error", "Invalid Credentials!", parent=self.root)

        except ValueError:
            messagebox.showerror("Error", "Invalid Input Format!", parent=self.root)

    def deposit_action(self):
        if self.current_user == -1:
            messagebox.showwarning("Warning", "Please login first!", parent=self.root)
            return

        try:
            amt = simpledialog.askfloat("Input", "Enter Deposit Amount", parent=self.root)
            if amt is None: return

            if amt > 0:
                self.accounts[self.current_user].deposit(amt)
                self.accounts[self.current_user].add_transaction(f"Deposited: {amt}")
                messagebox.showinfo("Success", f"Amount Deposited Successfully!\nCurrent Balance: {self.accounts[self.current_user].balance}", parent=self.root)
            else:
                messagebox.showerror("Error", "Deposit amount must be greater than zero!", parent=self.root)

        except ValueError:
            messagebox.showerror("Error", "Invalid Input Format!", parent=self.root)

    def withdraw_action(self):
        if self.current_user == -1:
            messagebox.showwarning("Warning", "Please login first!", parent=self.root)
            return

        try:
            amt = simpledialog.askfloat("Input", "Enter Withdraw Amount", parent=self.root)
            if amt is None: return

            if self.accounts[self.current_user].withdraw(amt):
                self.accounts[self.current_user].add_transaction(f"Withdrawn: {amt}")
                messagebox.showinfo("Success", f"Amount Withdrawn Successfully!\nRemaining Balance: {self.accounts[self.current_user].balance}", parent=self.root)
            else:
                messagebox.showerror("Error", "Insufficient Balance or invalid amount!", parent=self.root)

        except ValueError:
            messagebox.showerror("Error", "Invalid Input Format!", parent=self.root)

    def balance_action(self):
        if self.current_user == -1: 
            messagebox.showwarning("Warning", "Please login first!", parent=self.root)
            return

        messagebox.showinfo("Balance", f"Current Balance: {self.accounts[self.current_user].balance}", parent=self.root)

    def details_action(self):
        if self.current_user == -1: 
            messagebox.showwarning("Warning", "Please login first!", parent=self.root)
            return

        a = self.accounts[self.current_user]
        messagebox.showinfo("Account Details", f"Account No: {a.account_number}\nName: {a.account_holder_name}\nBalance: {a.balance}", parent=self.root)

    def trans_action(self):
        if self.current_user == -1: 
            messagebox.showwarning("Warning", "Please login first!", parent=self.root)
            return

        messagebox.showinfo("Transaction History", self.accounts[self.current_user].get_transactions(), parent=self.root)

    def logout_action(self):
        self.current_user = -1
        messagebox.showinfo("Success", "Logged out successfully!", parent=self.root)


# Run the application
if __name__ == "__main__":
    app = BankGUI()
    app.run()