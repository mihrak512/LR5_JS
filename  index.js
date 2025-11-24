import BankTransaction from './bankTransaction.js';

const transactions = [
    new BankTransaction(1000, '2024-01-15', true, false),
    new BankTransaction(2500, '2024-01-16', false, true)
];

console.log('First transaction:');
transactions[0].show();

console.log('\nSecond transaction:');
transactions[1].show();

console.log('\n=== Дополнительная демонстрация ===');

const clonedTransaction = BankTransaction.clone(transactions[0]);
console.log('\nCloned transaction:');
clonedTransaction.show();

console.log('\nAre original and cloned the same?', transactions[0] === clonedTransaction);

const transactionCopy = transactions[1].copy();
console.log('\nAre original and copy the same?', transactions[1] === transactionCopy);

console.log('\nProcessing second transaction:');
transactions[1].processTransaction();
transactions[1].show();

console.log('\nDeleting cloned transaction:');
clonedTransaction.delete();