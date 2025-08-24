const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/ecommerce'); // Or use process.env if you set up dotenv

const products = [
  {
    title: 'T-Shirt',
    description: 'Comfortable cotton T-shirt for everyday wear.',
    price: 20,
    variants: [
      {
        color: 'White', size: 'M', inventory: 10,
        imageUrl: 'https://www.google.com/imgres?q=white%20tshirt&imgurl=https%3A%2F%2Fwww.nextprint.in%2Fcdn%2Fshop%2Ffiles%2Fplainround_e14d1f6c-a7da-4033-9626-d782fe705a61_medium.png%3Fv%3D1713781466&imgrefurl=https%3A%2F%2Fwww.nextprint.in%2Fproducts%2Fplain-round-neck-white-tshirt-with-your-own-photo-name-and-city-name-printed&docid=3bnonBInwtLk0M&tbnid=pUva5-_VZGj1EM&vet=12ahUKEwj92fXExsSNAxUDzDgGHcOwDHYQM3oECHoQAA..i&w=240&h=240&hcb=2&ved=2ahUKEwj92fXExsSNAxUDzDgGHcOwDHYQM3oECHoQAA'
      },
      {
        color: 'Black', size: 'L', inventory: 7,
        imageUrl: ''
      },
      {
        color: 'Blue', size: 'S', inventory: 5,
        imageUrl: 'https://images.unsplash.com/photo-1618354691435-df207f44b2cd?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Shirt',
    description: 'Formal wear shirt made of premium fabric.',
    price: 35,
    variants: [
      {
        color: 'White', size: 'M', inventory: 10,
        imageUrl: 'https://images.unsplash.com/photo-1571126772372-1696c11875d1?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Grey', size: 'L', inventory: 6,
        imageUrl: 'https://images.unsplash.com/photo-1612252053813-9c1b1945b58e?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Blue', size: 'XL', inventory: 8,
        imageUrl: 'https://images.unsplash.com/photo-1603575448364-d71b5f127d6f?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Jeans',
    description: 'Stretchable denim jeans for everyday comfort.',
    price: 50,
    variants: [
      {
        color: 'Blue', size: '32', inventory: 9,
        imageUrl: 'https://images.unsplash.com/photo-1618354691435-df207f44b2cd?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Black', size: '34', inventory: 7,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Dark Blue', size: '30', inventory: 5,
        imageUrl: 'https://images.unsplash.com/photo-1610070359474-79c199a7133a?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Pyjama',
    description: 'Soft cotton pyjama for comfortable sleep.',
    price: 25,
    variants: [
      {
        color: 'Grey', size: 'M', inventory: 6,
        imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6950?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Navy', size: 'L', inventory: 4,
        imageUrl: 'https://images.unsplash.com/photo-1593720213428-28f2a29e13d3?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Black', size: 'XL', inventory: 5,
        imageUrl: 'https://images.unsplash.com/photo-1606312617581-5e621b30e864?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Shorts',
    description: 'Casual summer shorts for outdoor fun.',
    price: 22,
    variants: [
      {
        color: 'Beige', size: 'M', inventory: 5,
        imageUrl: 'https://images.unsplash.com/photo-1600185365291-4d24e7aebec5?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Olive', size: 'L', inventory: 6,
        imageUrl: 'https://images.unsplash.com/photo-1581579184934-1a3f15b9206a?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Black', size: 'S', inventory: 8,
        imageUrl: 'https://images.unsplash.com/photo-1581579184940-73e3f25e32f7?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Shoes',
    description: 'Sporty sneakers with excellent grip.',
    price: 60,
    variants: [
      {
        color: 'White', size: '42', inventory: 12,
        imageUrl: 'https://images.unsplash.com/photo-1587583771273-1d6fef58f2e6?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Black', size: '41', inventory: 9,
        imageUrl: 'https://images.unsplash.com/photo-1610070359474-79c199a7133a?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Grey', size: '43', inventory: 6,
        imageUrl: 'https://images.unsplash.com/photo-1606813902734-2f132ec9ebf3?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Socks',
    description: 'Pack of soft cotton ankle-length socks.',
    price: 12,
    variants: [
      {
        color: 'Black', size: 'Free', inventory: 20,
        imageUrl: 'https://images.unsplash.com/photo-1618354691435-df207f44b2cd?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'White', size: 'Free', inventory: 18,
        imageUrl: 'https://images.unsplash.com/photo-1602810311422-c56fa66586c9?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Grey', size: 'Free', inventory: 15,
        imageUrl: 'https://images.unsplash.com/photo-1585386959984-a415522e3f60?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Jacket',
    description: 'Windproof jacket perfect for cool evenings.',
    price: 70,
    variants: [
      {
        color: 'Black', size: 'M', inventory: 6,
        imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Blue', size: 'L', inventory: 4,
        imageUrl: 'https://images.unsplash.com/photo-1539882180419-f74a9fef77b5?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Green', size: 'XL', inventory: 5,
        imageUrl: 'https://images.unsplash.com/photo-1539882180408-46a45f84ba80?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Hoodie',
    description: 'Fleece-lined hoodie to keep you warm.',
    price: 55,
    variants: [
      {
        color: 'Maroon', size: 'M', inventory: 6,
        imageUrl: 'https://images.unsplash.com/photo-1570982522379-bdefe6c4c768?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Black', size: 'L', inventory: 8,
        imageUrl: 'https://images.unsplash.com/photo-1603575448364-d71b5f127d6f?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Grey', size: 'XL', inventory: 4,
        imageUrl: 'https://images.unsplash.com/photo-1585386959984-a415522e3f60?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Coat',
    description: 'Elegant wool coat for winter fashion.',
    price: 90,
    variants: [
      {
        color: 'Camel', size: 'M', inventory: 3,
        imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Black', size: 'L', inventory: 5,
        imageUrl: 'https://images.unsplash.com/photo-1570612861542-284f4c12e75f?auto=format&fit=crop&w=800&q=80'
      },
      {
        color: 'Grey', size: 'XL', inventory: 2,
        imageUrl: 'https://images.unsplash.com/photo-1606813902734-2f132ec9ebf3?auto=format&fit=crop&w=800&q=80'
      }
    ]
  }
];

Product.deleteMany().then(() => {
  Product.insertMany(products).then(() => {
    console.log('✅ 10 products with 3–4 variants each added');
    mongoose.connection.close();
  });
});