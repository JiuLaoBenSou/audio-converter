// Paired guides use local links so the reader stays in the same language.
export const guides = [
  {
    slug: 'ogg-to-mp3',
    zh: {
      label: 'OGG 转 MP3',
      title: 'OGG 怎么转 MP3？从 QQ 音乐下载的文件如何判断',
      description: '教你用浏览器把普通 OGG 转成 192 kbps MP3，分辨 OGG、Opus 和 QMC 文件，排查改后缀、无法解码和输出仍为 OGG 的问题。',
      body: `
<p class="lead">拿到一个文件名以 <code>_L.ogg</code> 结尾的文件，可以直接试转。文件名里的字母无法告诉你它用了哪种编码。</p>
<p><a class="article-button" href="./#drop">选择 OGG 文件转 MP3 →</a></p>
<h2>先用一首歌试转</h2>
<ol><li>保留原文件名，选择本地的 .ogg 文件。网页会读取文件内容，识别普通音频后自动开始转换。</li>
<li>查看处理队列中的「实际输出」。显示 MP3 时，点这一行的「下载」。请用下载的新文件测试播放。</li>
<li>如果目标是车载播放器，先在车上试听这一首。确认能播放、快进和切歌后，再批量处理其余文件。</li></ol>
<h2>同样叫 OGG，为什么有的文件转不了？</h2>
<p>Ogg 是容器，里面可以装 Vorbis、Opus 等不同编码的音频。浏览器需要能解码里面的声音。把 .ogg 改成 .mp3 只改变文件名，播放器读到的内容仍然相同。</p>
<dl><dt>队列提示无法解码</dt><dd>先确认文件已下载完整。试着用同一浏览器打开原件，再用另一款浏览器试转。能在音乐客户端播放，也可能依赖客户端自己的解码能力。</dd>
<dt>队列提示暂不支持</dt><dd>如果原始文件是 .qmcogg、.mgg 等特殊格式，请保留原后缀。部分版本需要额外密钥，本站暂不支持。</dd>
<dt>下载结果依然是 OGG</dt><dd>查看最初的文件类型。若刚完成的是<a href="./ncm-qmc.html">特殊格式恢复</a>，可把恢复出的普通 OGG 文件再选一次，单独转为 MP3。</dd></dl>
<h2>需要保留原件吗？</h2><p>建议保留。普通 OGG 转换的输出为 192 kbps MP3。若原音频已用有损编码，转码还会再损失一些细节。播放器已支持原文件时，可以直接使用原件。<a href="./mp3-quality.html">了解转码对音质的影响</a>。</p>`
    },
    en: {
      label: 'OGG to MP3',
      title: 'How to convert OGG to MP3 and fix playback errors',
      description: 'Convert an OGG file to 192 kbps MP3 in your browser. Check Vorbis and Opus compatibility and learn what to do when a recovered file is still OGG.',
      body: `
<p class="lead">If a music player skips your OGG tracks, try one song first. Keep its original extension so you can compare the source with the MP3 copy.</p>
<p><a class="article-button" href="../en.html#drop">Choose an OGG file →</a></p>
<h2>Test a single track</h2>
<ol><li>Choose the local .ogg file. Conversion starts automatically when the tool recognizes ordinary audio that your browser can decode.</li>
<li>Look for MP3 in the queue’s actual output field. Download that row and play the new file.</li>
<li>For a car stereo, try skipping ahead in the track and switching tracks before converting the rest of your library.</li></ol>
<h2>Why one OGG works and another fails</h2>
<p>Ogg can carry audio encoded with Vorbis, Opus or another codec. Your browser needs to decode the audio inside. Renaming the file leaves that audio untouched.</p>
<dl><dt>The browser cannot decode the file</dt><dd>Check that the download finished. Try playing the original in the same browser, then try converting it in another browser. A music app may have its own decoder.</dd>
<dt>The queue says the format is unsupported</dt><dd>Check the extension on the original download. QQ Music files such as .qmcogg and .mgg can use special wrappers. Versions that require extra keys are unsupported.</dd>
<dt>The result is still OGG</dt><dd>If the first step was <a href="./ncm-qmc.html">recovering a wrapped file</a>, save the recovered OGG and choose it again as ordinary audio to make an MP3 copy.</dd></dl>
<h2>Should you keep the original?</h2><p>Yes. Converting lossy audio to 192 kbps MP3 can discard more detail. If your player already handles the source file, you can skip the conversion. Read about <a href="./mp3-quality.html">MP3 quality and repeated encoding</a>.</p>`
    }
  },
  {
    slug: 'm4a-to-mp3',
    zh: {
      label: 'M4A 录音转 MP3',
      title: 'M4A 录音怎么转 MP3？手机录音导出与长录音处理',
      description: '把手机上的 M4A 录音保存为本地文件，在浏览器转成 MP3。了解录音时长和内存限制，解决选不到文件、解码失败和长录音转换中断。',
      body: `
<p class="lead">录音在手机里能听，发给别人却打不开？先导出一份 M4A 文件，再把它转成便于分享的 MP3 副本。原始录音可以留在手机里。</p>
<h2>从录音应用拿到文件</h2><p>在录音应用里选中要分享的那一条，通过分享或导出功能将副本存到设备的文件夹。记下保存位置。若拿到的是一个分享链接，先下载实际的音频文件，网页只能读取你选择的本地文件。</p>
<p><a class="article-button" href="./#drop">打开工具，选择 M4A 录音 →</a></p>
<h2>转换前先看录音长度</h2>
<p>单个文件上限为 100 MB，普通音频最长 20 分钟。解码后的内存限制也会影响结果。比如一段 15 分钟的录音，即使文件只有几 MB，展开为音频采样后也可能超限。</p>
<ul><li>短语音可以直接试转。成功后下载 MP3，试听开头、结尾和说话较轻的地方。</li>
<li>长访谈建议先复制原件，在录音编辑器里按话题分成 5 到 10 分钟的小段。给文件名加上 01、02 等序号，便于下载后按顺序播放。</li>
<li>如需一份连续的长录音，可用支持该编码的桌面转换工具处理原件。</li></ul>
<h2>为什么 M4A 也会解码失败？</h2><p>M4A 文件里可以是 AAC 或 ALAC 等编码，浏览器的支持情况有差异。先检查原件能否从头播放到结尾。若只有特定应用能打开，可尝试用它自带的导出功能生成兼容副本。</p>
<p>按 192 kbps 估算，10 分钟的 MP3 约为 14.4 MB。若原来的语音码率较低，输出可能更大。处理私密录音前可以查看<a href="./privacy.html">本地处理和隐私说明</a>。</p>`
    },
    en: {
      label: 'M4A recordings to MP3',
      title: 'How to convert an M4A voice recording to MP3',
      description: 'Save a phone recording as a file, convert M4A to MP3 locally and handle long interviews, missing recordings and browser decoding errors.',
      body: `
<p class="lead">A voice memo that plays on your phone may be hard to open on someone else’s device. Make an MP3 copy for sharing and keep the original recording for editing.</p>
<h2>Get the recording into the file picker</h2><p>In your recording app, select the memo and use its share or export option to save a copy to a folder on the device. Remember the folder name. If you received a sharing link, download the audio file first. The converter reads local files you choose.</p>
<p><a class="article-button" href="../en.html#drop">Choose an M4A recording →</a></p>
<h2>Check the duration before converting</h2><p>The limits are 100 MB per file and 20 minutes for ordinary audio. Decoded audio also has a memory limit. A 15-minute voice memo can exceed it even if the compressed file takes up only a few megabytes.</p>
<ul><li>For a short memo, download the MP3 and listen to the start, the last sentence and a quiet passage.</li>
<li>For an interview, duplicate the original and use an audio editor to split it at natural pauses into 5 to 10 minute clips. Prefix filenames with 01, 02 and so on to keep them in order.</li>
<li>If you need a single continuous recording beyond the limit, use a desktop converter that supports the source codec.</li></ul>
<h2>Why an M4A file may fail to decode</h2><p>M4A files can contain AAC or ALAC audio. Browser support varies. Check that the original plays to the end. If only the recording app can play it, look for a compatible export option in that app.</p>
<p>At 192 kbps, ten minutes of MP3 audio takes about 14.4 MB. A low bitrate voice memo may grow when converted. For private recordings, read <a href="./privacy.html">how local processing works</a>.</p>`
    }
  },
  {
    slug: 'flac-wav-to-mp3',
    zh: {
      label: 'FLAC / WAV 批量转 MP3',
      title: 'FLAC、WAV 批量转 MP3，怎样分批和打包下载？',
      description: '用浏览器把 FLAC 和 WAV 批量转为 192 kbps MP3。按单个文件和队列大小分批，估算输出体积，核对 ZIP 里的曲目并保留原件。',
      body: `
<p class="lead">准备把一张专辑拷进车载 U 盘？先选一首 FLAC 或 WAV 做播放测试，再把其余曲目分批转换。请保留无损原件，方便以后重新导出。</p>
<p><a class="article-button" href="./#drop">选择多首音频转 MP3 →</a></p>
<h2>一次能放多少首？</h2><p>一个队列最多容纳 20 个文件，输入合计不超过 250 MB，每个文件不超过 100 MB。按原文件大小分批。普通音频每首最长 20 分钟，解码后仍受内存限制。</p>
<div class="table-wrap"><table><caption>以 12 首歌为例</caption><thead><tr><th>原文件</th><th>建议分批</th></tr></thead><tbody>
<tr><td>每首 30 MB 的 FLAC</td><td>先选 8 首，共 240 MB。下载并清空后再选 4 首。</td></tr>
<tr><td>每首 50 MB 的 WAV</td><td>每批最多 5 首。可分成 5 首、5 首、2 首。</td></tr></tbody></table></div>
<h2>核对 ZIP 里的曲目</h2><ol><li>等队列处理结束，核对成功条数。某一首失败时，可以先下载其他成功的曲目。</li><li>点击「打包下载」，解压「御用音乐包.zip」。检查文件数量，试听后再清空队列。打包失败时仍可逐个下载。</li><li>把解压出的 MP3 复制到 U 盘。若有同名曲目，先按专辑建文件夹，避免复制时覆盖。</li></ol>
<h2>转换后能省多少空间？</h2><p>假设每首 4 分钟，12 首合计 48 分钟。按 192 kbps 算，输出约 69 MB，另有少量文件开销。MP3 是有损格式，保留原件才能继续用原始质量编辑。<a href="./mp3-quality.html">了解码率和音质</a>，或查看<a href="./how-to-use.html">图文操作步骤</a>。</p>`
    },
    en: {
      label: 'Batch FLAC / WAV to MP3',
      title: 'Batch convert FLAC and WAV to MP3 and download a ZIP',
      description: 'Plan a batch of FLAC or WAV tracks, estimate the size of the MP3 copies and check a ZIP before transferring tracks to a USB drive.',
      body: `
<p class="lead">For a car stereo or a portable player, convert one track first and try it on the device. Once it plays, make MP3 copies of the rest of the album. Keep your lossless originals for future edits.</p>
<p><a class="article-button" href="../en.html#drop">Choose multiple tracks →</a></p>
<h2>How many tracks fit in one batch?</h2><p>The queue accepts up to 20 files and 250 MB of input in total, with a 100 MB limit per file. Plan around the size of your source tracks. Each ordinary audio track is limited to 20 minutes and must also fit in decoded memory.</p>
<div class="table-wrap"><table><caption>Two ways to split a 12-track album</caption><thead><tr><th>Source</th><th>Batch plan</th></tr></thead><tbody>
<tr><td>30 MB per FLAC</td><td>Start with eight tracks (240 MB). Download and clear the queue, then add the last four.</td></tr>
<tr><td>50 MB per WAV</td><td>Five tracks fill the queue by size. Use batches of five, five and two.</td></tr></tbody></table></div>
<h2>Check the tracks in your ZIP</h2><ol><li>Wait for the queue to finish and count the successful rows. If one track fails, you can still save the others.</li><li>Choose Download ZIP and extract Music Pack.zip. Count the files and play a track before clearing the queue. If packing fails, download individual rows.</li><li>Copy the extracted MP3 files to the USB drive. Use separate album folders to avoid overwriting tracks with matching names.</li></ol>
<h2>How large will the copies be?</h2><p>Twelve four-minute tracks add up to 48 minutes. At 192 kbps the MP3 copies take about 69 MB plus a little overhead. MP3 compression discards some detail, so keep the sources. Read about <a href="./mp3-quality.html">bitrate and quality</a> or see the <a href="./how-to-use.html">illustrated instructions</a>.</p>`
    }
  }
];

export const guidePages = lang => guides.map(guide => ({
  slug: guide.slug, updated: '2026-12-15', ...guide[lang]
}));
