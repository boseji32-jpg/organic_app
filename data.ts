import { Product, User } from './types';

export const mockUser: User = {
    id: 'user-123',
    name: 'Jane Doe',
    email: 'jane@organica.com',
    rewards: 1250,
    lastOrder: 'ORD-54321',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAw0STT7Q3I2fBlsr7UFwZelAYykeOqPeX2RPYqaJX04W1ksqEGlyQGxvxixeTNnfKXTPs00OO1ILblh-BkPYhFdgtZ4WrmrD_Yjg-TSv99w7ADSZlqCGcnHxf2ALiuwprRnUPn8rhU99ZRikI4z6mq7E-EGMknzP3IbuoQ2ASm5R5sIr2BQwFbnItjMEyUmW_Ep9WSnM15YdnqzYl7HNf--aIrk8vFIS2of3ibvKprB4GTWNz-Z9Pn71O9QVea8twre6GiDAE-Lzg'
};

export const mockProducts: Product[] = [
    { 
        id: 1, 
        name: "Organic Spinach", 
        price: 4.99, 
        category: "Vegetables", 
        certified: true, 
        weight: "250g",
        rating: 4.8,
        reviews: 120,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf-ktbok-7O3QFLQrWvw9hnCdD4OPcJdWUWtKVa3UxqvChf6oQ-25U8lvqXxM7Mz4Ip99uqV7-ELtnVZcWNDYeZKvKiyJ59jqn0G8bHTSkND4Ei-2iin60314sOvpUGidd-tABHbRsme5sj8Zdo6b43-k0DLLnr0ajnx0IPNsgWWkdvJ49e11CTn09BA42p5RjE6xbzmw9_Dot-XPjbsq2cwWDopVOmX0gWn7K0-Z-TCLL8OUqZKvpOIAp6LjrIyw9knZo1VGrBLc" 
    },
    { 
        id: 2, 
        name: "Organic Kale", 
        price: 3.49, 
        category: "Vegetables", 
        certified: true, 
        weight: "200g",
        rating: 4.5,
        reviews: 85,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7gDTnNplVZ_9vX5CyvIJsmjqNfP2GhhV61WEQNuU5x1eCawG9VyslErSOrQnq1Bwztv775TMr15kuS04aiagvzKsA_ilMSehNPc6tiGAe6FkjJLipHaIhJ_93NIZBLL_g_f6d0rjrUZ9pUmqNNoFZsH3P48qjgwF4q-tqlu1YCwh3tmqqtS7b9dDj23VdTgoHl7zRgwdnnafNOs13hMF-OUbfPFd9XmgML7NCa8WBPasO9wOnt47Yf84yMfnTCvT9ZgtnVWatLFI" 
    },
    { 
        id: 3, 
        name: "Heirloom Tomatoes", 
        price: 6.99, 
        category: "Vegetables", 
        certified: true, 
        weight: "500g",
        rating: 4.9,
        reviews: 200,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDB-5PUgxLWIm0ZtuGsEnoVRnpcPgOzuH2wl8wQ3QU5XnDj7EX1O6D5L8dAqFTlT9ql8kw5yo1RQi45dAy639fy4WpM34j8SCM4KF9FPPzSk7E-T3Fx26EG-6TUuHWoxyF50HabDciYeUhPDSYnEyBK9BiElgRdQKFDUClLyWtIHOMmCC9pwzE6azYwUxGu9WmuOyE2Rjx5EVMd1GXsG7mXH1RPb31TDWZvbI5VY8yMOqCOS58afNq2UNQg16-TrKXVvahFA0aDj7I" 
    },
    { 
        id: 4, 
        name: "Organic Carrots", 
        price: 2.99, 
        category: "Vegetables", 
        certified: true, 
        weight: "1lb Bunch",
        rating: 4.7,
        reviews: 150,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKdxSjaiIc5_2Ml78y4R65_9lM9Z7LtV_uAtliaGS_DWDmy2eDTzCVmr0loyjis9YONSApFUhI-jE6gzZrtK0qU-o5NVtCBKJlJKFMZAQJvuH12DN2ny80tt-i5Fxx3bcPegs8artVHMq24KWf8-65iZiPr4DBZg_gNHDRsfJKZJ_ewLyvBzx4K1NdsJHmFuyImJ2FqvqgoVV5OkSRtPxUXxxeHigixCXMsLIzHF16dR_FZ8bFwBKOfx_LrKhwOa-teVlkTKF5pJs" 
    },
    { 
        id: 5, 
        name: "Organic Oranges", 
        price: 4.99, 
        category: "Fruits", 
        certified: true, 
        weight: "per lb",
        rating: 4.8,
        reviews: 125,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5FkL_i5CJYLf8Un9nZsB1CpD3MRKsoa3qvYgOBo4hS2c3BkZRV_J6vtzy7GyHkEeOnrrW8T69WY0PcLRkgiReP3mlMrqTC_TfgIGOJl5Ce-SU--LLsSqmkpsmCXZZSpe2_uqBVcAwwHBkTc0HWLx66okvwpfUvLDHpEtzxtChZ-GQN-gKwNTUi79Zn0ZJMbY2r7JtmWl4ep53EKnacGO_JBM59oBkHwoUo5DL5hOtgpXb_xZRlhJdJpDQU2vPenZ8CwaX6Oxf3Eo",
        description: "Juicy, sun-ripened, and packed with Vitamin C. Experience the unparalleled taste of our certified organic oranges, grown in nutrient-rich soil."
    },
    {
        id: 6,
        name: "Organic Strawberries",
        price: 5.99,
        category: "Fruits",
        certified: true,
        weight: "1 lb package",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7uMZCozk84W4ucgfiUyNnMSuRpsfAHiHtX_PBQzxUeznxcfXwkaGKAONdiKOqBTSBefh_5d-q8Dggc9P1gqX1OcF7zLvnqmZ_Ww7PQFUYWplaUN_wooF_XXE8ei4dLwZfbomL1_oLO5FSpohtPBqAkOa-g8LnCnpzvkAkalcgvxnusQiaJK8ZApNih9P9lwc3cMw4ABVFFA-MNqks7YQkvWAfbTyujepatS3YbYKDa5po89TOQaEhea8_1xhkTckIEfH1WwC5tQI"
    },
    {
        id: 7,
        name: "Free-Range Eggs",
        price: 4.99,
        category: "Dairy & Eggs",
        certified: true,
        weight: "dozen",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrTvoCA-VdTO03P4UK_0YeB5mkSsK9W7liLvNCYYZ2kI1GZhV46p0Hr0siH0TGj9Uw9l4l_d7gO_CeM2Wm5TG87yxrf-cvZKi_16h05JYjWWIZ2uRfsbiqhELOSqxdTZnqd-Gpzmxpf7o64uidUh8EgV0Cu4-njjwwkptM8gPj8DzIQ47pcCum-OJ2WPxYWSwbmGL-SMogbJ5KNCbvoJNveces_BSToD6td0zUfNtxHGkrTYHEr1AirdwsauRiOIIA7wwyDY9l96Q"
    },
    {
        id: 8,
        name: "Organic Wheat Flour",
        price: 6.99,
        category: "Flours",
        certified: true,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPQyldjFFXaL5VCb7uQ8K3n5wIhjMvYHSdnr1m8W8g_T0GVf_WtLbYXBVumBH1FfNamWsp-mwhghKv0RNH65SAEMSg8P5C24Yxrn653zs4t1ao0EbNhLracVd6KVG0T56G0iQazK21ZulTUzQnJgScFDwfvRPyr_d2nJowZ9hn49fjA8xCcy8dIimtmTcyi4PGQp-H5oKMtTbK72WCBDTdifgSl7ZHaI5xyn7bQPurYHo5QfmSKyq3Yr0pp_SiqGhct0FM_c7cupE"
    },
    {
        id: 9,
        name: "Organic Broccoli",
        price: 2.50,
        category: "Vegetables",
        certified: true,
        weight: "per lb",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjn_QGoZtpH2r9iZdjfkLAEBFmYrmdmkoW53nUTLyJkm8AdpYaSAEzU_SMgwbP2v5m--g1SounKkqczQ0cmd72tUaagonQmEslwzq1218FqfN7yDaKQK2OUUIqHjDHn7TRTTYR0_JwZymTbU4EeeKb-SpqXXNBOBThNgKysiPO5WnFx0qa-qbZqyZQr72cYIrkiM3U-3rat0h3_L8CabLPKz47uSNcDXHej00mbEtpiFLn8uu0XLa_BwxHRE9GdSAUheWbb2xvuFM"
    },
    {
        id: 10,
        name: "Sourdough Bread",
        price: 6.50,
        category: "Bakery",
        certified: false,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkDTn1joVQu39pkwSi3mAtfk92Gw3a4t-Xz-0lnMEHAS84M_m5F5P8MX4Vwzmu_xpichzf6EWMeeYgOrE7AssWpYCHg_GnW6TxlyYxke16Vb2PvXr-tCvlUm7FCDu-JDomIidKLR8qgPHJvk8LF4Rjb02ifeyjQQwiFVR3TsbATD6jrgNvjesquusOj7N-36ZT-ozWwjNveRfGZ7AoiroalzLXHIgCh_DGO4YoYN4fVC0edjKO-YwONr4GJVExyokjW2nAm81OYHw"
    }
];

export const categories = [
    { name: 'Flours', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPQyldjFFXaL5VCb7uQ8K3n5wIhjMvYHSdnr1m8W8g_T0GVf_WtLbYXBVumBH1FfNamWsp-mwhghKv0RNH65SAEMSg8P5C24Yxrn653zs4t1ao0EbNhLracVd6KVG0T56G0iQazK21ZulTUzQnJgScFDwfvRPyr_d2nJowZ9hn49fjA8xCcy8dIimtmTcyi4PGQp-H5oKMtTbK72WCBDTdifgSl7ZHaI5xyn7bQPurYHo5QfmSKyq3Yr0pp_SiqGhct0FM_c7cupE" },
    { name: 'Pulses', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB12sPAgZl-_8poK3uUNV-CvF6rr9OqQ8ZrPS-CUuZmHro5-4Ujs1_835vUi34ihKHLMXmlIUk7hsz0dHMTzYlT7uJbHVsQUcGa4qpjg4xwnCItukzmRaA-h2FBfp0209MZtrGtlRWjvQLhg9upXhU7vgcZVKwmiT0K3Za9KFAt7sf9ziIbWy1yAnYVAcCEBNX77m7Au5FpVEGbK5r2hD-UmOOiz_bH-m_VtfPO7d5NnNf7UmsRy6_l56A7uFIDVI0aDn6JEl9jHlc" },
    { name: 'Spices', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQOgNBuGO6ay0PwhVPuHk52jqbjub0YPmzdkUoMZeWN48OSNUM1BHwScX89jrERg7350lCj74bRJvg9hBmCmPzizpT_xaIe9Ba00_8yy3R0i0LjI1gzexZqiuXSsCJzEp0MwQdp35nWoNovCbcko3F4HJVv0Kr6EXCbw--GWlT4AK0m4OZiz2uvfXozFd10hwzGglUgoCuQjxBmbIhgTkbquCexsn8pwtNwvn-W8_CChpFHPdJXCw41aWZ7tVPv1WmAy4a26uNUws" },
    { name: 'Ghee', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhF7ffjzMA3Z_Mr60gFqzcdlgQpY92M-uGmaBno3L8sPwmP47qDf-BQRQ35rOms7dbh7R_-N3OMxiVrY3RdSYSS1m7FtwyR7hyjVn_bwAiUjrtlHMyxTJ292I3B6IqU5g6jhnoL5SihGH-2iUktbSETfF6Ft06n64LRwfgx1mx-EaJwl-ikA8i4DdWLntBgjrqsV14I5uXXQ6uY60bmp-6E6TfMlc8pJ0INC7g6ZBH9q0Y3RvaEv_G0XSWDZeXgUy0rhOEub4U-QM" },
    { name: 'Oils', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdz-sZIZhCLRX5io4tKHH7cDEnR8X-Y96ShVjYf-7MByWyt3OPRJJTE9rBO0FhKB6jUJoz-v9koAem9hwAYEfCXrrYvCTS8iADwbdEXLvw1Ic93wPKCBzU18i_8cffK_WvJ7PqjrTq9py-kY5W4i2eEdlTaLSaJZvv2hz14avYfTaA8czqOjiK2X637IZN--DnY3SKP7mL7KGqHJP8jpTv95lkW51sFzKbYwlhC5zdZ8o4AsV-JCUN0xnk4fulKeBifhL3BSz_aJc" },
    { name: 'Sweeteners', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgztrKb8mg0oqhjpvka92b69qJ4LfdcgVz4VTkjzO9T5tPJD4rYp-QmEyEG70782DDihsp4pXQlR-AuVoKNYxG9Qh-kERQ_Noo8CTfpBM7Vo-6zs92DMFw2EVnPXrvYBh_9JgUsEuBYG-4RLGuq9F1KygAew3n4hjbqW-pVZG4sAMUK2zteBXNtbo4MP2pt78mCmNpYA3H5vVfiD3tZicKQlVPmzR997G2fv9URT6M86K5ixNbyIgDgln31cnRHic04tfvEXHB58o" },
    { name: 'Nuts & Seeds', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnfkxgIL5gujKW-z9jVAzM6VO69V-XQihVqgixB0EjIGBitmg5o8yUN5N5tC3fXzPp0S1dfEjlmJ5nMEpVThSHMSsjSquh_FKlkEp72rfepPDZmtzttWdnPgGIu4T3HiVZSOEiSyDO9Pq_bzDiGN2suyytvjYKysE-MlLUjkUKrNkzO-ZemneUBitzitZh38qM_LQQIGjBHXa15pNqhOJv83j2N-qoKAgonGfmQfaQew21mY8WWmJLYQXJbJvbaP3Vxrj4u0hwgYQ" },
    { name: 'Superfoods', image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBHk8gFKhJdXwl7zQjgvCOqvavovZh5JxU3uvwa5S4_Jc1lQkVkQ8XaJ_ST2LdztisvhrIt82-DwYtEKy9IC8KYWxdeZYXsO32msCpcKjpNJ-cNoPpr4a7rYGefLiTdwIDf8bB-kD4bW1junIDrfnwVFD267Ew_kQztkpsExFgvdqAd56PzrvT-MPr60MzPFF2m5aGtzFDyub5_2TfWSU5rcp9Ni4XlVwVpuObLgVeGg0_nay-gw3UYldiN-i-JHlvL1cpBijgmNOU" }
];