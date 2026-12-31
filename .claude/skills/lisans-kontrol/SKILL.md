---
name: lisans-kontrol
description: Siteye yeni bir metin, meal, çeviri, ses, yazı tipi, görsel veya veri eklemeden önce kullan. Lisansın nasıl doğrulanacağını ve LISANSLAR.md'ye nasıl yazılacağını anlatır.
---

# Lisans kontrolü

Kural: lisansı doğrulanıp `LISANSLAR.md`'ye yazılmamış hiçbir şey depoya girmez. Depo herkese açık olduğundan “yalnız taslak” da yayımlanmış sayılır.

## Adımlar
1. Malzemenin **asıl kaynağının** lisans sayfasını aç ve oku (ikinci el siteye güvenme). Açılamıyorsa: doğrulanmadı = kullanılmaz.
2. Şu soruları cevapla: Kopyalamak serbest mi? Değiştirmek serbest mi? Herkese açık depoda barındırmak serbest mi? Kaynak gösterme şartı ne? 
3. Eser sahibi ölmüşse: Türkiye'de koruma ölümden 70 yıl sonra biter. GitHub ABD'de olduğundan ABD durumuna da bak (1929 öncesi yayımlar güvenli; sonrası belirsiz olabilir). Belirsizliği gizleme, `LISANSLAR.md`'ye yaz ve kararı kullanıcıya bırak.
4. Dijital metin hangi baskıdan? Eski bir baskıyla veya bağımsız ikinci bir kopyayla karşılaştır. Sadeleştirilmiş/tenkitli yeni neşirlerin kendi telifi vardır: onlardan kopyalama, yalnız karşılaştır.
5. `LISANSLAR.md`'ye ekle: kaynak, adres, lisans, şartlar, sitedeki yeri, doğrulama tarihi, açık kalan sorular.
6. Metni betikle al (elle yazma); ham hâlini ve yapılan her işlemi kaydet (`scripts/meal-al.mjs` örneği).

## Bilinen sonuçlar (yeniden araştırma)
- Kullanılır: Tanzil Uthmani (değiştirmeden, atıfla); Amiri Quran, Literata, Inter (SIL OFL).
- Kullanılmaz: Quran.com/Quran Foundation verisi ve sesleri; KFGQPC Hafs yazı tipi; Tanzil'deki “Elmalılı”; Diyanet ve güncel mealler; everyayah/archive.org'daki lisansı belirsiz tilavetler.
- Açık lisanslı Türkçe hadis çevirisi yok → Arapça asıl + sitenin kendi aktarımı.
- Doğrulanmış serbest tilavet kaydı yok → ses kapalı.
