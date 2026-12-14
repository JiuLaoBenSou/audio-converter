// Original help articles, rendered as independent static pages by build.mjs.
import {ncmPages} from './ncm-guides.mjs';
import {guidePages} from './format-guides.mjs';
import {englishPages as helpEn} from './content-en.mjs';
export const englishPages=[...helpEn,...ncmPages('en'),...guidePages('en')];
const helpZh = [
  {slug:'about', label:'关于', title:'关于转MP3：浏览器里的音频转换工具', description:'了解转MP3的用途、作者、免费使用方式，以及音频转换、格式恢复和自愿支持的边界。', body:`
<p class="lead">让已有的音频文件，更方便地在熟悉的播放器里播放。</p>
<h2>这个网站做什么</h2><p>转MP3（zhuanmp3.com）是 Foster Fei 维护的在线音频工具。你可以把浏览器能够解码的 OGG、FLAC、WAV、M4A 等普通音频转为 MP3，也可以尝试恢复本工具支持的 NCM、QMC 等文件。无需注册账号。</p>
<p>两条处理路线有所不同：普通音频转为 192 kbps MP3；特殊格式则尝试恢复原音频，结果可能是 MP3、FLAC 或 OGG。网站名称并不表示每一个文件都会变成 MP3。具体版本和浏览器兼容性以处理队列的结果为准。</p>
<h2>音频在本地处理</h2><p>选择的文件由浏览器读取，并在设备上完成处理，文件不上传服务器。原文件不会被工具覆盖；你自行下载结果。网页本身仍需联网加载，广告、网站分发与访问统计可能产生网络请求，详见<a href="./privacy.html">隐私政策</a>。</p>
<h2>为什么免费</h2><p>当前核心转换功能免费使用。网站已接入 Google AdSense 广告脚本，也接受自愿打赏，以支持日常维护。是否支持作者不影响处理或下载；网站不提供付费解锁、会员或额外密钥服务。广告是否展示取决于广告平台、地区及浏览器设置。</p>
<h2>使用边界</h2><p>本工具是独立项目，与网易云音乐、QQ 音乐及其他音乐平台没有官方关联。它不提供歌曲搜索、音频下载源、账号登录或版权授权。请只处理你拥有权利或已获许可的文件，并遵守来源平台条款；能够处理某种文件不代表你获得了传播或商业使用权。</p>
<p>特殊格式会随客户端版本变化，需要额外密钥或不兼容的文件暂不支持。重要文件请保留原件，处理后先试听再决定是否使用。</p>
<h2>开始与反馈</h2><p><a href="./how-to-use.html">阅读图文使用说明</a>，或直接<a href="./">返回转换工具</a>。兼容性、页面问题及权利相关反馈请查看<a href="./contact.html">联系页面</a>。所用开源组件及许可见<a href="./THIRD_PARTY_NOTICES.md">开源归属</a>。</p>`},
  {slug:'contact', label:'联系', title:'联系转MP3作者与问题反馈', description:'通过作者 Foster Fei 的公开邮箱联系转MP3，了解兼容性问题、隐私请求、权利反馈和自愿支持的处理方式。', body:`
<p class="lead">遇到问题，先保留原文件，再把能复现的情况告诉作者。</p>
<h2>联系作者</h2><p>本工具由 Foster Fei 维护。问题反馈、隐私请求与权利相关事宜，请发邮件至：</p><p><a class="article-button" href="mailto:fanghong1994@gmail.com">fanghong1994@gmail.com</a></p>
<p>点击地址可用你的邮件应用撰写邮件，也可以复制地址自行发送。联系无需付费，作者不承诺固定回复时限。本站没有内置留言表单。</p>
<h2>反馈转换失败</h2><p>请说明文件后缀、文件大小、操作系统、浏览器及版本，并复制队列里的完整错误提示。说明“选中文件后失败”还是“下载后播放器无法播放”，有助于区分解码、文件版本和输出兼容问题。不要发送账号密码、密钥、付款凭证中的敏感信息或未经授权的歌曲文件。</p>
<h2>隐私与权利相关请求</h2><p>请写明涉及的网页地址、问题说明，以及便于核实的权利或请求依据。网页选择的音频没有上传服务器，作者无法从服务器取回你的音频。广告、Ko-fi 或支付平台处理的数据，需要按各平台的隐私及支持渠道提出相应请求；本站无法代替它们删除日志。</p>
<h2>自愿支持与付款问题</h2><p>转换工具免费，打赏属于自愿支持，不购买下载资格或服务承诺。本站仅展示支持入口与收款码，不接收银行卡号或处理扣款。请付款前核对收款方和金额。也可通过 <a href="https://ko-fi.com/fosterfei" rel="noopener noreferrer">Ko-fi 支持作者</a>；这是打赏入口，不是问题反馈所必需的步骤。</p><p>如误付或希望申请退款，请发邮件说明付款渠道、时间与金额，并在支付平台查询交易或申请协助。请勿在公开渠道发布完整交易号或个人资料。退款需核实交易并结合原支付渠道规则处理；本站不提供自动退款，也不承诺一律可退。</p>
<h2>发送前可以先检查</h2><ul><li>换用近期版本的 Chrome、Edge、Firefox 或 Safari。</li><li>单个文件是否超过 100 MB，普通音频是否超过 20 分钟。</li><li>文件是否需要额外密钥，或属于暂不支持的版本。</li></ul><p><a href="./how-to-use.html">查看使用说明</a> · <a href="./privacy.html">查看隐私政策</a></p>`},
  {slug:'privacy', label:'隐私政策', title:'转MP3隐私政策：本地文件、广告与访问统计', description:'说明转MP3如何在浏览器本地处理音频，以及 Google AdSense、Cookie、Cloudflare 统计、保留期限和个性化广告设置。', body:`
<p class="lead">音频文件不上传服务器；网页访问、广告和第三方入口有各自的数据处理方式。</p><p>适用网站：zhuanmp3.com。更新日期：2026 年 10 月 29 日。维护者：Foster Fei。隐私联系邮箱：<a href="mailto:fanghong1994@gmail.com">fanghong1994@gmail.com</a>。</p>
<h2>1. 音频文件和本地数据</h2><p>你选择或拖入的音频文件不上传服务器，格式恢复与转换全部在浏览器本地完成。工具在内存中读取文件、生成结果，通过浏览器下载到你指定的位置。工具不会覆盖原文件，也不会把文件中的封面地址发送出去补取封面。</p><p>处理队列与结果由当前页面在内存中管理，清空队列或关闭页面后不再由工具保留；下载的副本、原件及浏览器自身的下载记录由你管理。语言选项会保存在此浏览器的 localStorage（audio-converter-language）中，未设置自动到期时间，直到你更改或清除网站数据。本站没有注册账号、音频云存储或上传接口。</p>
<h2>2. Cookie 和 Google AdSense 广告</h2><p>本站使用 Google AdSense，已加入发布商 ca-pub-4153958256787466 的广告脚本。Google 及其合作伙伴可能使用 Cookie 或类似技术，根据你此前访问本站或其他网站的记录投放广告、衡量广告效果并防范滥用。请求中可能涉及 IP 地址、浏览器信息和设备标识等数据，具体取决于平台、地区与选择设置。本站工具本身不依赖广告 Cookie 才能转换音频。</p><p>网站分发与安全服务也可能使用必要的安全 Cookie。第三方 Cookie 的种类、有效期和实际使用情况由相应供应商、浏览器及地区设置决定，本站不承诺统一的固定期限。接入脚本不代表每次访问都会展示广告。</p>
<h2>3. 关闭个性化广告与管理网站数据</h2><p>你可以前往 <a href="https://adssettings.google.com/" rel="noopener noreferrer">Google 广告设置</a>关闭或调整个性化广告；其他合作伙伴的选项可参考 <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer">广告行业退出页面</a>。关闭个性化不等于关闭所有广告。</p><p>你也可以在浏览器中查看、限制或删除 Cookie 与网站数据，清除语言偏好。阻止第三方脚本可能使广告或访问统计无法运行，音频本地处理仍取决于浏览器的文件、解码和 Worker 支持。</p>
<h2>4. 访问统计与保留期限</h2><p>本站通过 Cloudflare 分发并保护网页。边缘流量统计可涉及请求时间、IP 地址、网址、浏览器标识、状态码、安全事件与流量汇总，用于可用性、安全和性能分析；这些请求数据不包括你在工具中选择的音频内容。当前页面未接入 Google Analytics。</p><p>Cloudflare 还会向本站页面自动注入 Web Analytics 性能统计脚本。它用于页面访问及加载性能等指标；按照供应商说明，该统计工具不使用 Cookie、localStorage 或指纹来跟踪访客。脚本是否实际报告受网页安全策略、浏览器和网络条件影响，并非每次访问都会被完整记录。</p>
<div class="table-wrap"><table><caption>不同数据的保留方式</caption><thead><tr><th>数据</th><th>保留与控制</th></tr></thead><tbody><tr><td>所选音频与生成结果</td><td>在本地页面内存中处理，无站方服务器副本；下载文件由你管理。</td></tr><tr><td>语言偏好</td><td>浏览器本地保存，无自动过期；可在浏览器设置中删除。</td></tr><tr><td>Cloudflare Web Analytics</td><td>官方说明：未采样的 beacon 数据保留 7 天，之后聚合为约 10% 的数据量；历史数据可查询过去 6 个月。这不表示所有原始连接日志都在 6 个月后统一删除。</td></tr><tr><td>Cloudflare 边缘统计与连接日志</td><td>官方说明 Free/Pro 自适应分析数据集至少保留 31 天，单次查询最多 30 天；其他数据集按套餐及配置不同。本站尚未逐项核实账号的数据集设置或底层连接日志的最终保留期，不能以统计查询窗口代替删除期限。</td></tr><tr><td>广告数据、Cookie 与外部联系数据</td><td>由 Google、其合作伙伴、Ko-fi 或支付平台依用途、政策、设置及法定义务保留；不同项目没有统一期限。本站未取得这些供应商针对每一条记录的最终删除日期。</td></tr></tbody></table></div>
<h2>5. 最少量的处理计数</h2><p>本站使用独立的 Cloudflare Worker 与 D1 数据库，按文件后缀大类、界面语言和 UTC 日期汇总处理结果，另统计单曲/ZIP 下载触发与 ZIP 生成失败次数。应用只保存按天累计值；计数表不保存音频、文件名、路径、标签、封面、精确大小或时长、异常原文、访客标识、IP 地址或浏览器标识。Cloudflare 为传输、运行和安全仍会处理连接及运维数据。</p><p>应用汇总表保留最近 90 个 UTC 日期的数据，由每日定时任务清理。供应商恢复副本、连接日志和采样运维诊断有各自的保留规则，不能将其理解为所有供应商副本都在第 90 天不可恢复地删除。测试计数单独标记；下载触发不代表文件已保存，也不统计打赏点击或到账。</p><p>这些计数不增加跟踪 Cookie 或访客身份，不影响转换和下载。浏览器开启“请勿跟踪”（Do Not Track）或全局隐私控制（GPC）时不发送；也可<a href="./?metrics=off">以关闭处理计数的方式打开工具</a>，对本次工具页访问生效。这不会关闭已有广告或 Cloudflare 边缘流量统计。</p><h2>6. 外部服务及你的选择</h2><p>网站由 GitHub Pages 托管，Cloudflare 提供分发与安全服务；访问网页所需的连接可能由这些服务处理。点击 Ko-fi 或使用收款码后，你主动向该平台或支付机构提供的资料适用其规则，本站不会因此取得你的完整支付资料。第三方服务可能在你所在地区以外处理数据，请参阅相应政策。</p><p>如有与本站有关的隐私疑问，请发邮件至 <a href="mailto:fanghong1994@gmail.com">fanghong1994@gmail.com</a>。你主动发送的邮箱地址、邮件内容及附件会由作者通过邮箱服务用于回复和处理请求，请只提供必要资料。本站没有为这些联系邮件设置统一的自动删除期限；处理完毕后按必要性、争议处理及适用义务保留或删除，邮箱供应商另依其政策处理邮件数据。第三方掌握的资料及其访问、删除请求请同时向对应供应商提出。政策会随功能或供应商变化更新，最新版本在本页公开。</p>
<h2>供应商说明</h2><ul><li><a href="https://support.google.com/adsense/answer/1348695?hl=zh-Hans">Google AdSense 隐私披露要求</a>、<a href="https://policies.google.com/technologies/ads?hl=zh-CN">广告数据与 Cookie 说明</a></li><li><a href="https://developers.cloudflare.com/web-analytics/about/">Cloudflare Web Analytics 隐私设计</a>、<a href="https://developers.cloudflare.com/web-analytics/faq/">采样及历史数据期限</a></li><li><a href="https://developers.cloudflare.com/changelog/post/2026-10-02-30-days-analytics-on-every-plan/">Cloudflare 边缘统计查询与保留说明</a>、<a href="https://www.cloudflare.com/privacypolicy/">Cloudflare 隐私政策</a></li><li><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub 隐私声明</a>、<a href="https://ko-fi.com/terms">Ko-fi 条款与隐私入口</a></li></ul>`},
  {slug:'how-to-use', label:'使用说明', title:'音频转换使用说明：选择、处理、试听与下载', description:'用三张操作图解学习 OGG、FLAC、WAV 转 MP3，以及 NCM/QMC 恢复、单曲下载和 ZIP 打包；附三个使用场景与失败排查。', body:`
<p class="lead">选择文件 → 等待处理 → 试听并下载。全程不需要注册。</p>
<h2>第一步：选中本地音频</h2><figure><img src="./assets/help/select.svg" alt="操作示意：点击选择文件，或把音频拖入浅绿色选择区" width="720" height="240"><figcaption>点击“选择文件”，也可以从文件夹拖入多个音频。</figcaption></figure><p>打开<a href="./">转换工具</a>，点击“选择文件”，或把文件拖到绿色区域。每个文件不超过 100 MB；普通音频转码最长支持 20 分钟。不要仅通过改后缀来转换格式。</p>
<h2>第二步：等待队列处理</h2><figure><img src="./assets/help/queue.svg" alt="操作示意：队列展示处理进度、已转换的 MP3 和已恢复的 FLAC" width="720" height="240"><figcaption>看队列中的文件状态和实际输出格式，失败原因也会显示在这里。</figcaption></figure><p>普通音频由浏览器解码并转为 192 kbps MP3，已有 MP3 原样保留。NCM/QMC 等受支持的特殊格式尝试恢复原音频，输出不一定是 MP3。请保持网页打开；文件多时分批处理，避免内存不足。</p>
<h2>第三步：试听并保存</h2><figure><img src="./assets/help/download.svg" alt="操作示意：使用单个文件下载按钮，或点击打包下载获得 ZIP" width="720" height="240"><figcaption>单曲下载或打包下载均可，原文件不会被修改。</figcaption></figure><p>处理成功后可先试听，再点击该文件旁的“下载”。有多个结果时点击“打包下载”获得 ZIP；中文版名称为“御用音乐包”。打包大小超过 150 MB 时请逐个下载或分批处理。仅打包下载成功发起后显示自愿支持弹窗，点击“朕已阅”即可关闭，不影响下载。单曲下载和打包失败不弹窗。</p>
<h2>三个常见使用场景</h2><h3>OGG 文件想在老播放器里播放</h3><p>选择 OGG，等待显示“已转换 · MP3”，下载后在目标播放器试听。能否解码取决于浏览器；换较新的浏览器可能改善兼容性。MP3 有损编码不提升音质。</p><h3>FLAC 文件想换成更方便携带的 MP3</h3><p>保留 FLAC 原件，再用本工具生成 MP3 作为日常播放副本。不要删除原件后指望从 MP3 完整还原无损音频，详见<a href="./mp3-quality.html">音质说明</a>。</p><h3>NCM/QMC 文件无法直接播放</h3><p>选择你有权处理的文件，看是否能恢复。成功后按实际后缀选择播放器；若输出 FLAC，它仍是 FLAC。提示需要额外密钥或暂不支持时，本工具不会要求你提交账号或获取密钥，详见<a href="./ncm-qmc.html">格式说明</a>。</p>
<h2>处理失败时</h2><ul><li>检查大小和时长，尝试单个文件，关闭其他占用内存的页面。</li><li>使用新版浏览器；WMA、APE、AIFF、DFF 等格式可能无法解码。</li><li>特殊格式可能版本不兼容、需要额外密钥或已损坏，重命名后缀不能修复。</li><li>结果不能在某个播放器播放时，先核对真实后缀和播放器支持的编码。</li></ul><p>仍有问题？请按<a href="./contact.html">联系页面</a>提供错误提示与浏览器信息，无需发送歌曲内容。</p>`},
  {slug:'ncm-qmc', updated:'2026-12-15', label:'NCM / QMC 是什么', title:'NCM 文件怎么打开？恢复成 FLAC 后如何转 MP3？', description:'了解 NCM、QMC 与 MP3、FLAC、OGG 的区别，为什么恢复后不一定是 MP3，以及额外密钥和不同客户端版本的支持限制。', body:`
<p class="lead">文件的外层封装与里面的音频编码，是两件事。</p><h2>NCM、QMC 从哪里来</h2><p>NCM 常见于网易云音乐客户端保存的特定文件；QMC 及其一些相关后缀常见于 QQ 音乐客户端。它们可能在普通音频外增加专用封装或保护处理，因此不能简单当作 MP3 直接播放。后缀相似也不保证内部结构完全相同，平台、客户端与版本之间会有差异。</p><h2>“恢复原音频”是什么意思</h2><p>对本工具能处理的文件，恢复过程尝试去掉支持的外层处理，得到原本的音频码流。若内部是 FLAC，结果就是 FLAC；若是 OGG 或 MP3，结果也会保留相应格式。部分文件的内嵌标题、作者和封面可能被写入输出标签，但不代表重新编码了音频。</p><p>这与把解码后的声音重新压成 MP3 不同。工具没有在恢复步骤中统一把所有结果再次有损编码，也不会把 FLAC 改个后缀伪装成 MP3。</p><h2>恢复出来是 FLAC 或 OGG，怎么再转成 MP3？</h2><p>在<a href="./#drop">转换工具</a>里选中你有权处理的原文件，查看队列标出的实际输出。若结果已经是 MP3，直接下载即可。若结果是 FLAC 或 OGG，先下载并保留这一份，再把下载到的普通音频放回工具，生成 MP3 播放副本。第二次转换受浏览器解码能力、时长和文件大小限制。</p><p>具体操作可参考<a href="./ogg-to-mp3.html">OGG 转 MP3 指南</a>和<a href="./flac-wav-to-mp3.html">FLAC 批量转换指南</a>。如果第一步就提示暂不支持，改后缀也无法得到可播放的 MP3。</p><h2>本站能处理哪些情况</h2><p>工具支持一部分 NCM、旧版 QMC，以及 QMC0 / QMCFLAC / QMC OGG 和部分相关变体；完整后缀列表见转换页面的“查看格式与说明”。支持后缀不等于支持该后缀的所有版本。新版文件若需要额外本地密钥或结构不兼容，会提示暂不支持，不提供账号登录或密钥获取功能。</p><h2>为什么改后缀没用</h2><p>把 song.qmc 改成 song.mp3，只改了文件名，内容仍可能是原来的封装；播放器依然无法识别。真正恢复需要理解对应结构。对普通 OGG、FLAC、WAV 生成 MP3，则需要解码和重新编码，详见<a href="./mp3-quality.html">MP3 音质说明</a>。</p><h2>遇到不支持的文件怎么办</h2><p>保留原文件，优先使用来源平台提供的播放、导出或授权下载方式。不要把账号凭据、密钥或私人文件交给不可信服务，也不要因本工具识别了后缀就认为一定能恢复。工具不提供音乐资源，更不提供版权许可；请只处理你拥有权利或获准使用的文件。</p><h2>实现参考与进一步阅读</h2><p>公开实现可帮助理解这些格式的历史处理方式，例如 <a href="https://github.com/taurusxin/ncmdump">ncmdump</a> 和 <a href="https://github.com/Presburger/qmc-decoder">qmc-decoder</a>。这些项目及本站的支持范围均不能代表平台当前所有文件；版本变化后可能失效。</p><p><a href="./how-to-use.html">按步骤开始处理</a> · <a href="./">返回转换工具</a></p>`},
  {slug:'mp3-quality', label:'MP3 与音质', title:'为什么转 MP3 会损失音质？码率与重复转码说明', description:'解释 MP3 有损压缩、192 kbps 码率、FLAC 转 MP3 与 OGG 再编码的区别，以及如何保留原件并减少重复转码。', body:`
<p class="lead">MP3 的优势是兼容与体积。转换不会凭空补回原文件没有的声音细节。</p><h2>有损压缩会舍弃信息</h2><p>MP3 采用有损音频编码，依据听觉感知模型压缩声音信息，以较小体积存储音频。被舍弃的信息不能仅靠再转回 WAV 或 FLAC 完整恢复。“听起来差不多”不代表数据完全相同；能否听出差别，还与素材、编码器、码率和播放条件有关。</p><h2>三种不同的处理</h2><div class="table-wrap"><table><thead><tr><th>处理方式</th><th>会发生什么</th></tr></thead><tbody><tr><td>FLAC / WAV → MP3</td><td>从源音频生成有损播放副本。FLAC 可以无损保存声音，转 MP3 后不再具有这一保证。</td></tr><tr><td>OGG / AAC 等有损音频 → MP3</td><td>先解码、再用另一种有损编码压缩，可能叠加损失。更高的输出码率也不能恢复之前已丢失的信息。</td></tr><tr><td>受支持的 NCM / QMC → 原音频</td><td>本工具尝试恢复内部音频码流，保留原编码；恢复本身不是统一转成 MP3 的步骤。</td></tr></tbody></table></div><h2>本站的 192 kbps 意味着什么</h2><p>普通音频的 MP3 输出使用 192 kbps，兼顾常用播放器兼容性和体积。按这个码率估算，一分钟音频约 1.44 MB，五分钟约 7.2 MB，实际文件还受标签等开销影响。码率不是音质评分，也不等于源文件的真实质量。</p><p>本站已有 MP3 走原样保留路线，避免不必要的重复编码；特殊格式按原编码恢复。普通音频是否能够转码则取决于浏览器解码能力，当前不提供自行调节码率或“无损 MP3”选项。</p><h2>怎样减少不必要的损失</h2><ol><li>保留来源质量最好的原件，单独生成 MP3 作为播放副本。</li><li>从原件直接生成需要的格式，避免 MP3 → AAC → MP3 等反复转换。</li><li>先试听安静段、密集乐器或高频段，再在实际播放器里确认。</li><li>若目标播放器已支持原格式，可以直接播放，不必为改后缀而转码。</li></ol><h2>常见误区</h2><h3>把 MP3 转成 FLAC 就是无损音源了吗？</h3><p>不是。FLAC 可以无损保存解码后的那段声音，但不能补回 MP3 编码时已丢弃的内容，文件反而可能更大。</p><h3>输出码率比输入高，音质一定更好吗？</h3><p>不一定。更大的容器或码率不能创造源文件中缺失的信息，也不能据此判断录音、母带或编码质量。</p><h2>进一步阅读</h2><p><a href="https://www.iis.fraunhofer.de/en/ff/amm/consumer-electronics/mp3.html">Fraunhofer IIS：MP3 技术</a> · <a href="https://xiph.org/flac/faq.html">FLAC 官方常见问题</a>。实际输出策略以本站<a href="./how-to-use.html">使用说明</a>与处理队列为准。</p>`}
];

export const contentPages=[...helpZh,...ncmPages('zh'),...guidePages('zh')];
export function ncmNav(english=false,prefix='./'){
  const pages=ncmPages(english?'en':'zh');
  pages.push({slug:'ncm-qmc',label:english?'Why did I get FLAC instead of MP3?':'NCM 打不开或恢复成了 FLAC？'});
  const links=pages.map((p,i)=>`<a data-content-slug="${p.slug}" data-i18n="${['guideEditor','guideCar','guideRecovery'][i]}" href="${prefix}${english?'en/':''}${p.slug}.html">${p.label}</a>`);
  return `<nav class="format-guides ncm-guides" aria-labelledby="ncm-heading"><h2 id="ncm-heading" data-i18n="ncmHeading">${english?'NetEase Cloud Music guides':'网易云音乐使用指南'}</h2><div>${links.join('')}</div></nav>`;
}
export function guideNav(english=false,prefix='./'){
  const lang=english?'en':'zh';
  const links=guidePages(lang).map((p,i)=>`<a data-content-slug="${p.slug}" data-i18n="${['guideOgg','guideM4a','guideBatch'][i]}" href="${prefix}${english?'en/':''}${p.slug}.html">${p.label}</a>`);
  return `<nav class="format-guides" aria-labelledby="guide-heading"><h2 id="guide-heading" data-i18n="guideHeading">${english?'Conversion guides by format':'按格式查看转换指南'}</h2><div>${links.join('')}</div></nav>`;
}

const emailLink=link=>`<!--email_off-->${link}<!--/email_off-->`;
export const contentNav = (english=false,prefix='./') => `<nav class="content-nav" aria-label="${english?'Help and policies':'说明与政策'}" data-i18n-aria="contentNav">${helpZh.map((p,i)=>`<a href="${prefix}${english?'en/':''}${p.slug}.html" data-content-slug="${p.slug}" data-i18n="contentLink${i}">${english?['About','Contact','Privacy','How to use','NCM / QMC explained','MP3 quality'][i]:p.label}</a>`).join('')}</nav><p class="contact-email">${emailLink('<a href="mailto:fanghong1994@gmail.com">fanghong1994@gmail.com</a>')}</p>`;

export function renderContentPage(page, policy,english=false) {
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  const prefix=english?'../':'./',home=prefix+(english?'en.html':''),url=`https://zhuanmp3.com/${english?'en/':''}${page.slug}.html`;
  const alternates=englishPages.some(p=>p.slug===page.slug)?`<link rel="alternate" hreflang="zh-CN" href="https://zhuanmp3.com/${page.slug}.html"><link rel="alternate" hreflang="en" href="https://zhuanmp3.com/en/${page.slug}.html"><link rel="alternate" hreflang="x-default" href="https://zhuanmp3.com/${page.slug}.html">`:'';
  const other=english?'../'+page.slug+'.html':'./en/'+page.slug+'.html';
  const homeName=english?'Audio Converter':'音频转换工具';
  const crumbs=JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
    {'@type':'ListItem',position:1,name:homeName,item:new URL(home,url).href},
    {'@type':'ListItem',position:2,name:page.title,item:url}
  ]}).replaceAll('<','\\u003c');
  const body=page.body.replace(/<a\b[^>]*href="mailto:fanghong1994@gmail.com"[^>]*>fanghong1994@gmail.com<\/a>/g,emailLink);
  return `<!doctype html>
<html lang="${english?'en':'zh-CN'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="referrer" content="no-referrer">
<title>${esc(page.title)} - ${english?'ZhuanMP3':'转MP3'}</title><meta name="description" content="${esc(page.description)}"><link rel="canonical" href="${url}">${alternates}
<script type="application/ld+json">${crumbs}</script>
<meta property="og:site_name" content="ZhuanMP3"><meta property="og:locale" content="${english?'en_US':'zh_CN'}">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${url}">
<link rel="icon" type="image/svg+xml" href="${prefix}favicon.svg"><link rel="stylesheet" href="${prefix}style.css?v=20261101"><link rel="stylesheet" href="${prefix}content.css?v=20261215-ncm">
</head><body class="content-page"><header><div class="header-inner"><a class="brand" href="${home}"><img src="${prefix}favicon.svg" alt="" width="30" height="32">${english?'Audio Converter':'音频转换工具'}</a><a class="back-tool" href="${home}">${english?'Back to converter':'返回转换工具'} ↗</a></div></header>
<main><article><p class="article-kicker"><a href="${home}">${homeName}</a> › ${page.label}</p><h1>${page.title}</h1>${body}<aside class="article-end"><a href="${home}">${english?'Open audio converter':'打开音频转换工具'} →</a><span>${english?'Updated:':'最后更新：'} ${page.updated||'2026-11-01'}</span></aside></article>
<p class="translation"><a href="${other}" lang="${english?'zh-CN':'en'}" hreflang="${english?'zh-CN':'en'}">${english?'阅读中文版':'Read in English'}</a></p>
${ncmNav(english,prefix)}
${guideNav(english,prefix)}
<footer>${contentNav(english,prefix)}<p><a href="${prefix}">中文工具</a> · <a href="${prefix}en.html" lang="en">English tool</a> · <a href="${prefix}THIRD_PARTY_NOTICES.md">${english?'Open-source credits':'开源归属'}</a></p></footer></main></body></html>\n`;
}
