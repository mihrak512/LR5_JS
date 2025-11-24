import Transaction from './transaction.js';

class BankTransaction extends Transaction {
    #isCarbonated; 

    constructor(amount = 0, date = new Date().toISOString().split('T')[0], isCompleted = false, isCarbonated = false) {
        super(amount, date, isCompleted);
        this.#isCarbonated = isCarbonated;
    }

    get isCarbonated() {
        return this.#isCarbonated;
    }

    set isCarbonated(value) {
        if (typeof value !== 'boolean') {
            throw new Error('isCarbonated must be a boolean');
        }
        this.#isCarbonated = value;
    }

    show() {
        console.log('Bank Transaction details:');
        console.log(`Amount: ${this.amount}`);
        console.log(`Date: ${this.date}`);
        console.log(`Completed: ${this.isCompleted}`);
        console.log(`International: ${this.#isCarbonated}`);
    }

    delete() {
        this.amount = null;
        this.date = null;
        this.isCompleted = null;
        this.#isCarbonated = null;
        console.log('Bank Transaction instance has been permanently deleted');
    }

    copy() {
        const copy = new BankTransaction(this.amount, this.date, this.isCompleted, this.#isCarbonated);
        return copy;
    }

    static clone(transaction) {
        if (transaction instanceof BankTransaction) {
            return new BankTransaction(
                transaction.amount,
                transaction.date,
                transaction.isCompleted,
                transaction.isCarbonated
            );
        }
        return new BankTransaction(transaction.amount, transaction.date, transaction.isCompleted);
    }

}

export default BankTransaction;