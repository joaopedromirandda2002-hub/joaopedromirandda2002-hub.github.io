# Portfólio · João Miranda

Site estático (HTML, CSS e JS puros), publicado no GitHub Pages.

## Adicionar um vídeo novo

1. Gere os três arquivos com o mesmo nome (ex.: `meu-video`):
   - `media/v/meu-video.mp4` – vídeo completo, 720x1280
   - `media/p/meu-video.mp4` – prévia de 6 s, sem som, 360x640
   - `media/poster/meu-video.webp` – capa
2. Em `js/main.js`, acrescente um item na lista `WORKS` (título, cliente, categorias, duração, descrição e tags). Se o vídeo for horizontal ou quadrado, coloque `wide: true` e gere os arquivos sem forçar 9:16 (por exemplo `scale=1280:1280:force_original_aspect_ratio=decrease`).
3. `git add . && git commit -m "novo vídeo" && git push` – o site atualiza em cerca de 1 minuto.

Comandos de compressão usados (ffmpeg):

```
ffmpeg -i ORIGINAL.mp4 -vf "scale=720:1280:force_original_aspect_ratio=decrease,pad=720:1280:(ow-iw)/2:(oh-ih)/2,fps=30" -c:v libx264 -crf 27 -maxrate 2200k -bufsize 4400k -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart media/v/NOME.mp4
ffmpeg -ss 0.3 -t 6 -i ORIGINAL.mp4 -vf "scale=360:640,fps=24" -an -c:v libx264 -crf 30 -pix_fmt yuv420p -movflags +faststart media/p/NOME.mp4
ffmpeg -ss 4 -i ORIGINAL.mp4 -frames:v 1 -vf scale=540:960 -c:v libwebp -quality 78 media/poster/NOME.webp
```

## Link direto para um vídeo

`https://joaopedromirandda2002-hub.github.io/#v=renan` abre o site já tocando o vídeo `renan`.
