/**
 * Day 19 - Mini Sales Dashboard
 * Javascript 30 Day Challenge
 *
 * Console-based sales dashboard that analyzes sales records using
 * chained higher order functions: totals, regional revenue, top sale,
 * threshold filtering, grouping and averages.
 */

const sales = [
  { product: "Book", amount: 25, region: "EU" },
  { product: "Pen", amount: 3, region: "US" },
  { product: "Laptop", amount: 1200, region: "EU" },
  { product: "Notebook", amount: 8, region: "US" },
  { product: "Desk", amount: 350, region: "EU" },
  { product: "Chair", amount: 150, region: "US" },
  { product: "Monitor", amount: 220, region: "EU" },
  { product: "Webcam", amount: 60, region: "US" },
];

// TODO: Calculate and print total revenue
function totalRevenue(){
    return sales.reduce((total, n) => total + n.amount, 0);
}
// TODO: Calculate and print revenue per region
function totalRevenuePerRegion(region){
    return sales.filter(n => n.region === region)
                .reduce((total, n) => total + n.amount, 0); 
}
// TODO: Find and print the highest value sale
function highestValueSale(){
    return sales.reduce((highest, n) => n.amount > highest.amount ? n : highest);
}
// TODO: Print products with amount above 100 using filter()
function filterByPrice(price){
    return sales.filter(n => n.amount > price)            
}

function groupBy(array, keyFn){
    const grouped = {};
    array.forEach((item) => {
        const key = keyFn(item);

        if(!grouped[key]){
            grouped[key] = [];
        }

        grouped[key].push(item);
    });
    return grouped;
}

function averageSale(){
    return sales.reduce((total, n) => total + n.amount, 0)/sales.length;
}
console.log(totalRevenue());
console.log(totalRevenuePerRegion("EU"));
console.log(totalRevenuePerRegion("US"));
console.log(highestValueSale());
console.log(filterByPrice(100));
console.log(groupBy(sales,sale => sale.region));
console.log(averageSale());