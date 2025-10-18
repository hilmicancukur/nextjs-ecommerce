# Nextjs-ecommerce

## Installation

```bash
npm install && npm run dev
```

## Bilgiler

Authentication için next-auth@beta kullanıldı userslar firebase authentication ile kontrol edilip tüm işlem next-auth ile ilerletildi.

Json server kullanılmadı Firebase firestore kullanıldı.

Tüm istekler axios ile atıldı api/... endpointi altında topladım istekleri.

Sepet ve wishlist contextapi ile yönetildi. Eğer kullanıcı login olursa kullanıcının sepeti ile quest olarak oluşturduğumuz sepet mergelenip user cart collectionu güncellendi.
wishlist ve cart işlemleri cookie üzerine yazılıyor. Checkoutta yapılacak işlem için api/orders enpointide hazırlandı çalışıyor. ui tarafı yapılmadı. Sepete ekleme ve favorilere ekleme bölümleri için uyuşmazlıklar kontrol edilecek. ui eksiklikler devam edilecek.

Şu anda tüm enpointler hazır. Eksik kısımlar devam edilecek

## Doküman Linkleri

[Nextjs.org](https://nextjs.org/docs)

[nextjs-with-firebase](https://github.com/vercel/next.js/tree/canary/examples/with-firebase)

[Firebase Firestore](https://firebase.google.com/docs/firestore?hl=tr&authuser=0)

[Firebase admin SDK](https://firebase.google.com/docs/firestore?hl=tr&authuser=0)
