export const fetchReward = async () => {
  const rewards = [
    { brand: "Amazon", title: "₹50 Gift Card", icon: "🛒" },
    { brand: "Swiggy", title: "30% OFF Food", icon: "🍔" },
    { brand: "Zomato", title: "Free Delivery", icon: "🍕" },
    { brand: "Flipkart", title: "₹100 Cashback", icon: "💰" },
    { brand: "Meesho", title: "Flat ₹75 OFF", icon: "🛍️" },
    { brand: "BigBasket", title: "20% OFF Groceries", icon: "🥦" }
  ];

   return new Promise((resolve) => {
    setTimeout(() => {
      resolve(rewards[Math.floor(Math.random() * rewards.length)]);
    }, 1000);
  });
};