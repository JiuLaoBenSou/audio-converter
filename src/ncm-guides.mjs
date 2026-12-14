export const ncmGuides=[
  {
    slug:'netease-to-jianying',
    zh:{
      label:'网易云音乐怎么导入剪映？',
      title:'网易云音乐下载的歌怎么导入剪映？NCM 转 MP3 教程',
      description:'歌曲在网易云音乐里能听，剪映却搜不到或提示格式不支持？先找到本地文件，确认是不是 NCM，再按处理结果下载 MP3，导入剪映试听。',
      body:`<p class="lead">在网易云音乐里能听，打开剪映却找不到这首歌？先用文件管理器找到歌曲，看文件名最后几个字母。比如「片尾曲.ncm」，就可以按下面的步骤试一首。</p>
<h2>剪映里找不到下载的歌，先看文件在哪</h2>
<p>在电脑上查看网易云音乐的下载目录，再用文件资源管理器或访达打开。在手机上，看看系统的「文件」里能否选中这首歌。看不到后缀时，打开文件详情查看类型。</p>
<ul><li><strong>只有歌单链接或应用内缓存</strong>，请先从来源平台取得允许导出和使用的本地音频。这里无法读取歌单或应用的私有缓存。</li>
<li><strong>已经是 .mp3</strong>，先在系统播放器里试听，能播放就直接试着导入剪映。</li>
<li><strong>文件是 .ncm</strong>，直接把名字改成 .mp3 不会改变里面的音频。请保留原件。</li></ul>
<h2>怎么把 NCM 转成剪辑能用的 MP3？</h2>
<ol><li>选择你有权处理的 .ncm 文件，等处理队列显示输出格式。</li>
<li>显示 MP3 就点「下载」。如果显示 FLAC 或 OGG，可以先试着导入原音频。需要 MP3 时，下载这份 FLAC 或 OGG，再选中刚下载的文件转一次。</li>
<li>打开浏览器的下载记录，找到新生成的 .mp3。用了「打包下载」就先解压，再选里面的音频。</li></ol>
<p><a class="article-button" href="./#drop">选择 NCM 文件</a></p>
<h2>把音乐放到剪映时间线上</h2>
<p>电脑端在项目中导入刚保存的 MP3，把它拖到视频下方的音频轨道。手机端在项目的音频选项里找本地音乐或文件导入入口，选择保存位置。不同版本的入口名称可能不同。</p>
<p>从有声音的片段开始播放，检查波形和音量。如果在下载文件夹里能听，项目中却没声音，先检查轨道有没有静音、音量是否为零，以及播放指针是否在音频片段内。</p>
<p>若队列提示暂不支持，请查看<a href="./ncm-qmc.html">NCM 无法打开的原因</a>，或向来源平台获取可用版本。要公开发布视频，还需确认音乐允许用于该视频。</p>`
    },
    en:{
      label:'Use NCM audio in a video editor',
      title:'How to import NetEase Cloud Music into CapCut with an MP3 file',
      description:'Can’t find your NetEase download in a video editor? Locate the local track, check the NCM output and import the saved audio into your editing timeline.',
      body:`<p class="lead">If the track plays inside NetEase Cloud Music but is missing from the import window, check the file in your downloads folder first.</p>
<h2>Find a file the editor can open</h2>
<p>On a computer, check the download location in the music app and open that folder in Explorer or Finder. On a phone, check the Files app. File properties can show the extension if it is hidden.</p>
<ul><li>A playlist link or a private app cache cannot be selected here. Look for an authorized file export from the provider.</li><li>If you already have an MP3, play it outside the music app and try importing it directly.</li><li>For a file ending in .ncm, keep the original. Renaming it to .mp3 leaves the contents unchanged.</li></ul>
<h2>Get an MP3 copy</h2>
<ol><li>Select an NCM file you have permission to process and read the output format in the queue.</li><li>Download an MP3 result directly. If you get FLAC or OGG, try that file in your editor first. To make an MP3, download the recovered file and select it again in the converter.</li><li>Find the new MP3 in your browser downloads. Extract a ZIP before selecting individual tracks.</li></ol>
<p><a class="article-button" href="../en.html#drop">Choose an NCM file</a></p>
<h2>Check the track on the timeline</h2>
<p>In CapCut on desktop, import the saved MP3 into your project and drag it to an audio track below your video. On mobile, look for local audio or file import in the audio menu. Labels vary by version.</p>
<p>Play a section with a visible waveform. If the saved file sounds fine outside the editor, check the track volume, mute setting and playhead position. See <a href="https://www.capcut.com/resource/can-capcut-edit-mp3-files">CapCut’s MP3 editing guide</a> for a desktop example.</p>
<p>If the converter cannot recover the file, check <a href="./ncm-qmc.html">NCM support limits</a> or request an authorized export. Check that your music license covers your intended video use.</p>`
    }
  },
  {
    slug:'netease-car-usb',
    zh:{
      label:'车载 U 盘放不了歌？',
      title:'网易云音乐下载到 U 盘车里放不了？先检查 NCM 格式',
      description:'车机能读 U 盘，却跳过网易云音乐下载的歌曲？用一首能播放的 MP3 对照检查，再把支持的 NCM 转为 MP3，先试播一首再批量复制。',
      body:`<p class="lead">先把一首以前在这台车上能播放的 MP3 和一首新下载的歌放在同一个文件夹里。看看车机能读到哪一首，就能缩小排查范围。</p>
<h2>车机能读到 U 盘吗？</h2>
<ul><li><strong>整个 U 盘都没显示</strong>，先确认插口支持读取音乐，再对照车辆说明书检查 U 盘容量和文件系统。先保留盘里的资料，不要急着格式化。</li>
<li><strong>老歌正常，新歌不显示或直接跳过</strong>，在电脑上查看新歌的文件类型。如果是 .ncm，车机可能无法识别这种封装。</li>
<li><strong>新歌已经是 MP3</strong>，在电脑上直接播放 U 盘里的那份文件，确认复制完整，再按说明书核对车机支持的编码参数。本站会原样保留已有 MP3。</li></ul>
<h2>怎么把网易云音乐的 NCM 歌曲放进车载 U 盘？</h2>
<ol><li>在电脑上选一首有权处理的 NCM，查看队列里显示的格式。若结果是 MP3，直接下载。</li>
<li>若得到 FLAC 或 OGG，车机支持时可以先试原文件。要转成 MP3，下载恢复出的文件，再把它选入转换器。请保留原音频，转码会损失部分音质。</li>
<li>将下载的 MP3 复制到刚才的测试文件夹。等复制完成后安全弹出 U 盘，停车时试播，确认能听到整首歌再批量处理。</li></ol>
<p><a class="article-button" href="./#drop">先转换一首歌</a></p>
<h2>打包下载后为什么车机还找不到歌？</h2>
<p>打包下载得到的是 ZIP 压缩包。先在电脑上解压，检查文件后缀，把里面的音频复制到 U 盘。遇到需要再转的文件，可以按<a href="./flac-wav-to-mp3.html">批量转 MP3 指南</a>操作。</p>
<p>如果队列提示暂不支持，请查看<a href="./ncm-qmc.html">NCM 文件的支持范围</a>。直接修改后缀无法转换音频。</p>`
    },
    en:{
      label:'Play downloaded music from a USB drive',
      title:'Car stereo skips NetEase songs on USB? Check NCM and MP3 files',
      description:'Compare a known working MP3 with a NetEase download, check whether the car detects your USB drive and test one recovered song before copying a whole playlist.',
      body:`<p class="lead">Put a track that already plays in your car and one new download in the same folder on your USB drive. Check which songs appear while the car is parked.</p>
<h2>Does the stereo see the drive?</h2>
<ul><li><strong>No drive appears.</strong> Check whether the USB port supports audio playback. Look up drive capacity and file system requirements in the vehicle manual. Keep a backup before changing anything on the drive.</li>
<li><strong>The old song plays but the new one is skipped.</strong> Check the new file’s extension on a computer. A stereo that accepts MP3 may be unable to read the NCM wrapper.</li>
<li><strong>The new song already ends in .mp3.</strong> Play the copy on the drive from a computer to check for an incomplete transfer. Compare its audio settings with your manual. This converter leaves existing MP3 files unchanged.</li></ul>
<h2>Test one NetEase download</h2>
<ol><li>Choose one NCM file you have permission to process. If the queue shows MP3, download it directly.</li>
<li>If you get FLAC or OGG, try that file if your stereo supports it. For MP3, save the recovered file and select it again in the converter. Keep the original because MP3 encoding is lossy.</li>
<li>Copy the resulting MP3 into your test folder. Wait for the copy to finish, safely eject the drive and try the song while parked. Check playback before converting the rest.</li></ol>
<p><a class="article-button" href="../en.html#drop">Try one track</a></p>
<h2>What if only the batch is missing?</h2>
<p>Extract the downloaded ZIP on a computer. Check the extensions and copy the individual tracks to the drive. See <a href="./flac-wav-to-mp3.html">batch conversion steps</a> if you have several FLAC files.</p>
<p>For an unsupported file, read about <a href="./ncm-qmc.html">NCM recovery limits</a>. Changing the filename alone cannot convert the track.</p>`
    }
  }
];

export const ncmPages=lang=>ncmGuides.map(g=>({slug:g.slug,updated:'2026-12-15',...g[lang]}));
