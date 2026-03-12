import { Product, Artist } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Stellar Guardian Enamel Pin',
    artist: 'StarryPaints',
    price: 18.00,
    category: 'Keychains',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbA0LNK4BZJIK6FvItILCA3E0N_FefqfjwX4PS0zojrxJBfEZIwDQuYNLkh7D-nH7uCZ1m96dK690B_zyOf1BWJKzAhSMNke1hRAtBKxVNYPgjGv9acRzXggF28inyAa7k3DfEKH24Qt1_LEh8JTEgxm2jEQwfcdgobPTPWMJXTop5yaOH7HozNbpNvs-vUTSzMQ1_waFdId-NQn9jzZEh6VWu-8I7aTg3L94v1lFEuXw9qiVwmgUm9dqDXBBjWc3zKH1wl3pE5NI',
    rating: 4,
    reviews: 42,
    description: 'Vibrant anime style enamel pins collection with gold plating.',
    isNew: true
  },
  {
    id: '2',
    name: 'Glitch Art Sticker Pack',
    artist: 'Ink & Magic',
    price: 12.50,
    originalPrice: 15.00,
    category: 'Stickers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl_LHQ5reqXyWdvXqymgT1so_HQ_xeAtakSCMBo84TReUw_D27iok0c_6yMu7jCjKXjf-h8gt5dtyTs84Vpay6y3XGZQqb2_u7pYvNtEE_-WwJga63LtakqyswmPiLElpzH6o4Wl06EG6uJ7jrzwB3QdpJiuG5s3E7iXMKN88FHHRK1D-TObPZTFGShIqKfLmRPA7HVruSeoi3RDFzZcqYUztWVk5hPf0ZTfYLz9kqQELvInJWcAdNuC_pQ0OiOd8ROll3h6l7_9A',
    rating: 5,
    reviews: 128,
    description: 'Holographic sticker pack with various pop culture designs.',
    onSale: true
  },
  {
    id: '3',
    name: 'Neo-Tokyo Art Anthology',
    artist: 'CyberArtist',
    price: 45.00,
    category: 'Artbooks',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCT2NwWSyBmPQU9XnKBia_vhlc0k2YJF8phycQxfSTdynWBCtnYJ6PpSFijCjdMqrFeCk6JypjbhnW7398s8OozyXS6Jb9OCKohFQla8IEhoYiIUy-RriCETItVvM96_6V-0uGOEwozZU2r4Hgfz4D_Pl8YqBnRastvxyw6c2PiD5NUj43zo213uvJOSk8XmFR09vLrVUwVBnw9F4HvTF-M198tkjky1Tb0j3Z9wIZkJT0HEvpqEpRPtQeSPvqxcFiBcSVI7VYmMz4',
    rating: 5,
    reviews: 89,
    description: 'Artbook with colorful illustrations on the cover.',
    isSoldOut: true
  },
  {
    id: '4',
    name: 'Cyber Street Lights Poster',
    artist: 'CyberArtist',
    price: 22.00,
    category: 'Prints',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4niJHTm6Q2d3eYtVAZhcilEusL008clITxWcFwILkr2ZD5vXS3jSksfHUb4kji3EVLz9bsCR91u8u6S5_Tfahx1lpKKTqCOwtRLO2FnqOh70-08gwo7uUdR7faHulawlF13XHaRggwwfdNAz9OSUBl9U-j5_C_2Frjf7nD2gS6Cd-fAyqB9PVyPKjwJVRfPRVE2Pjn1Z4HKdV4pOuLRKnplkGfKa43nqHT9-DMfNZLQmG-DS_YMZxXF0B0iQ0QNR_EK3DvYN-BFw',
    rating: 4,
    reviews: 12,
    description: 'Cyberpunk themed poster on a wall.'
  },
  {
    id: '5',
    name: 'Magic Elixir Resin Charm',
    artist: 'Mizu Studio',
    price: 15.00,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyaBnGEhYikSW44mV_SX_GDtYEhiN6VS5RqG3imT-A3MG1k5seGhB0A2yePTwmexMbnRq2DAT4wzbpN4vHJZc-AACKT9mJTWAVZcH1353Yi4sIKtx7ii_q1I8ebANDU5Yd_5Q0yVMDV-fdZsVFDnJb6tJGultFV_hDNcWCix9Sgob4NvcXiTmaHf-YZ2KQDhqxCo6FItxaOfb2zvSQ6aVRxiZiJyShgzxm_WVKysLKS8QvvvnI-ixyiZ37obuljkgTX1nu5ZQdh58',
    rating: 5,
    reviews: 56,
    description: 'Handcrafted resin charms with glitter and flowers.'
  },
  {
    id: '6',
    name: 'Pixel Heart Cotton Tee',
    artist: 'Neon Prints',
    price: 28.00,
    category: 'Other',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_DtlFhvrauu2DzE9W0diXNW4LD0w0KMDQMagN8zEX_-n11sAmzP0mw7odT4rmVOs9x7gf-yt_r1iIf1A0MTf0HJpi1kMgAPGZfigOdOFwldXVf0PlMtPlM8VUJ_ljK2c2eLdPwCCJJfECoGSjjFNv9zacmsOhyw8KhHh44ZVp0hhMELAGcWry6MLFhM9P25mvgMqc-jtOo7_7NqIb_EywcbeJGCO2dpKbaR5YD0XW-edABA4mrV__RmBISHJVJrF6osq8X9_tFHQ',
    rating: 4,
    reviews: 31,
    description: 'Minimalist design t-shirt with custom print.'
  },
  {
    id: '7',
    name: 'Hand-Painted Resin Dice',
    artist: 'StarryPaints',
    price: 12.00,
    category: 'Keychains',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8b_nTVrkRcVquLwx5Mf2dlvt8BIYBAM5YrIW-hy5fOui9A4qmlApKmIYNePVtxwNZ3HanFbk3EqQAd5AkEygE5ZrHqNXl8BdYR_lLPcUiVEEvLhzEqvDb28RJvXAy0b19SZkhwCJTpCFxwyRAwnje3uH_jnXfm5IwdFcxzhA9XLvs4nMzquYmsdpfvt00BmcV8m7vKuD3WUVNjJ6S_laFxFS5Xlh1nDzUSdyiuEoRdvU6UWKhCy2uFxLBzKFxPiGT9oCzk2qNK48',
    rating: 5,
    reviews: 24,
    description: 'Custom Sparkle Finish • Set of 7'
  },
  {
    id: '8',
    name: 'Starry Night Sticker Pack',
    artist: 'Ink & Magic',
    price: 12.00,
    category: 'Stickers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkVCK3ZOAiodo-l4AQ3n-Z5ykkNzTqTUMcwN4QKY5nRirjOs2Vac4Mh4ho3y2QfogGj_Bx7cvnOBwCK_5ruXGpOwjoI-SXBkN95zUQ8dnIS8f-zd39t5cE9lqxfsrtI-k3je6e4OKR4V688c5rIFW2tRX5APCa7FzSg8VrqjoaMGFF09LtqXBd5_2NPJy1gfBYj6k0-0G8ZzpS4LlI9RwjUHuHy28AjdQGCCSsgCrNnzi6wqMEUTQvtbf1Ci2AvedHvzRubV1pYag',
    rating: 5,
    reviews: 64,
    description: 'Holographic Finish • Waterproof'
  }
];

export const ARTISTS: Artist[] = [
  {
    id: '1',
    name: 'Luna Lovegood',
    role: 'Enchanter',
    bio: 'Dreamy accessories inspired by the Quibbler and the Nargles. ✨',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmQ2hfD3satPcVk7OpT7PUurCw-6QhzPHL1StWpFK27RcHvcDJJU7A4YuAxFHtXadGyW8ljgMvwBvaxwYBVAP3Pgi-jWEaVdoq1WzxB4f8ishk7-l52M2S9shhotQxVjiBtZq656UKHdXMQfHMzC72dBkaDdd6eKgxQWIMM78zDVBR6z6uRZluTOBgQknRXGqmfSxZvOvcOjTHfzHCf-gJcP7-xcl4W6N7x2F8IqjVZxlgjR6Jpbmugpv94CspJAtMwC3PILTys8',
    emoji: '✨',
    color: 'bg-primary/10'
  },
  {
    id: '2',
    name: 'Pippin Took',
    role: 'Woodworker',
    bio: 'Hand-carved pipes and Shire comforts for your second breakfast. ☕',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJKCQcNy5hPhvPL7iK0gLWRlfWAT4jNg0UzkgDOw0RjuGqUnZwrKaIF9mI5-Z4n2cNjgSI1j7INRjaandjXOsc-oDNsnNMHucTQ1NWBp5KV1iT5Qq2WN574EFIILRP0lwLyilfUnZibHGQIkKjuUQ1s7fB_YrM5HC4RzKiXwudrxT7fibxowQ-JLSQerRRoH-ApdyRnl6Q467iATV73l25hcBmwCzkGmKIxUE_HtJdgSaHNNtCOVep6sMNpZxx48q8IlKff2URBbw',
    emoji: '☕',
    color: 'bg-amber-100'
  },
  {
    id: '3',
    name: 'Hermione Granger',
    role: 'Bibliophile',
    bio: 'Stitched spells and enchanted bookmarks for serious readers. 📚',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCctAwuPjOCrVru18dKl-ezTreS7gcM6KqeV_GldoBBKe6_gTMuJewhsIptlVRBOAk69uxbjfy7tUdAVWW_4LuMQfCcs3xX3puyI1esRu58TnulKHbSsacuL-v8Lm6SReSpqpFMRXJEhCy06isRjdKVsjK2q5DtR4dKblemzZQVqgolX0YDSHVlhJtcuf6s2dNbJwkEAApG07TwR8UOP0Jtb1s_DPsdiIZJNrmzNqCGRxbSEtt9eWj3qftrS4i3xffBRgTEUyL51I8',
    emoji: '📚',
    color: 'bg-rose-100'
  },
  {
    id: '4',
    name: 'Samwise Gamgee',
    role: 'Potter',
    bio: 'Garden-fresh pottery and rustic home decor from the heart. 🌱',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrFs2kqziJnOMsOqccmGrFAvwlHjmhwYQ37dMzRXI5iyS16Sdn8Pe4ECT-Rfi9UsIIUJOVdvsdfr1D9l4R5Ank4htjxHPUyZ41d4FsczOHYpkUCqsIh3BWgnvehOQ05G2wHFV_Sl4TbxMvZjEUhRR8u1asq0uEdII6XltIrIbeNmVX9nqqgAPNAQ6ylv3VsHARRDwwiyLn3Uixa5I6rqV4kX1shbH5WtrCQXPkSJqwwYShLIqNEBz4jnpH2X2Y4nI9YQXFfoVft3g',
    emoji: '🌱',
    color: 'bg-emerald-100'
  }
];
