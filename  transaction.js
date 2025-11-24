class Transaction {
    #amount;
    #date;
    #isCompleted;

    constructor(amount = 0, date = new Date().toISOString().split('T')[0], isCompleted = false) {
        this.#amount = amount;
        this.#date = date;
        this.#isCompleted = isCompleted;
    }

    get amount() {
        return this.#amount;
    }

    set amount(value) {
        if (typeof value !== 'number' || value < 0) {
            throw new Error('Amount must be a non-negative number');
        }
        this.#amount = value;
    }

    get date() {
        return this.#date;
    }

    set date(value) {
        if (!value || typeof value !== 'string') {
            throw new Error('Date must be a non-empty string');
        }
        this.#date = value;
    }

    get isCompleted() {
        return this.#isCompleted;
    }

    set isCompleted(value) {
        if (typeof value !== 'boolean') {
            throw new Error('isCompleted must be a boolean');
        }
        this.#isCompleted = value;
    }

    show() {
        console.log('Transaction details:');
        console.log(`Amount: ${this.#amount}`);
        console.log(`Date: ${this.#date}`);
        console.log(`Completed: ${this.#isCompleted}`);
    }

    delete() {
        Object.keys(this).forEach(key => {
            if (this[key] && typeof this[key] === 'function') return;
            this[key] = null;
        });
        console.log('Transaction instance has been deleted');
    }

    copy() {
        return this;
    }
    #processFee() {
        const fee = this.#amount * 0.02; 
        this.#amount -= fee;
        console.log(`Processed fee: ${fee}`);
        return fee;
    }

    processTransaction() {
        if (!this.#isCompleted) {
            this.#processFee();
            this.#isCompleted = true;
            console.log('Transaction processed successfully');
        }
        return this;
    }
    static clone(transaction) {
        return new Transaction(transaction.amount, transaction.date, transaction.isCompleted);
    }
}

export default Transaction;