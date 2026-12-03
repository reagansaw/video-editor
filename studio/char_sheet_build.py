"""人物角色设定图（character sheet）画布：一张参考照 → 4 张设定图。只搭画布，不 Run（Run 花 Reagan 的点数，他自己按）。
用法：python3 char_sheet_build.py            新建
      python3 char_sheet_build.py --update   原地改（已跑出的结果保留）"""
import json, sys
from studio_api import call
from suyen_broll_build import upload

WORKFLOW_ID = '7f301ad1-3e93-4cd1-88da-e93f50fdfe7b'   # 12-03 建好，之后用 --update
NAME = '人物角色设定图 · 米色西装男士 · 20261203'
REF = 'ref_man_beige_suit.jpg'

ID = ("@image1 is the identity reference. Keep this exact same person in every view: a young East Asian man, short dark-brown hair "
      "with a soft side part and volume on top, short sides, natural straight eyebrows, friendly dark-brown eyes, warm "
      "smile, clean-shaven, fair warm skin. Same outfit in every view: light beige-grey textured peak-lapel blazer with a small antique "
      "gold crown lapel pin on the left lapel, single button, four buttons on each cuff; dark navy shirt with a small white floral "
      "micro-print, open collar; matching beige trousers and dark brown leather shoes. Face, hairstyle, proportions and outfit must stay "
      "identical across all views. ")
SHEET = ("Professional character reference sheet, clean seamless light warm-grey studio background, soft even studio lighting, "
         "photorealistic, real photo texture, sharp focus, consistent scale, generous spacing between views, neat grid layout. "
         "No text, no labels, no letters, no numbers, no logos, no watermark, no props, no plants.")

SHEETS = [
    ('turn', '全身转面（正 / 3/4 / 侧 / 背）', '16:9',
     "Full-body turnaround in one row of four, standing in a relaxed neutral pose with arms at the sides: front view, three-quarter view "
     "facing left, full left profile, and back view. Head to toe visible in every view, same height, feet on the same ground line. "),
    ('head', '头部角度（正 / 3/4 / 侧 / 仰 / 俯）', '16:9',
     "Head-and-shoulders angle sheet in one row of five: front, three-quarter left, left profile, three-quarter right, and slightly "
     "looking up. Same framing and size for every head, neutral friendly expression with a slight smile. "),
    ('expr', '表情 3×3（9 种）', '1:1',
     "Expression sheet, 3 by 3 grid of head-and-shoulders portraits, front view, same framing in every cell: warm smile, big laugh, "
     "calm neutral, thinking with hand on chin, surprised, confident smirk, serious and focused, gentle listening nod, explaining "
     "with one open palm raised. Natural, believable expressions, not exaggerated. "),
    ('pose', '全身动作 4 种', '16:9',
     "Full-body pose sheet in one row of four, front or three-quarter view: standing presenting with one open palm toward the side, "
     "walking forward mid-stride, arms crossed confidently, and one hand adjusting the blazer lapel (like the reference photo). "
     "Head to toe visible in every pose, same scale. "),
]

NOTE = ("用法\n1. 左上是参考照，连到 4 个设定图节点（全身转面 / 头部角度 / 表情 / 动作）。\n"
        "2. 先 Run「全身转面」一张，看脸和衣服像不像；像了再 Run 其他 3 张。\n"
        "3. 不像就改左边提示再 Run。\n4. Claude 只搭画布，不按 Run。")

# ── 神化肖像：真人 + 参考风格图（金色圆环、墨绿底、云纹官服），取九天 / 值符 / 白虎的象，避开螣蛇 / 太阴 / 玄武 ──
STYLE_REF = 'ref_style_sage_ring.jpg'
MYTH_ID = ("@image1 is the identity reference: keep this exact young East Asian man's real human face, short dark-brown side-parted "
           "hair, natural straight eyebrows, dark-brown eyes, warm confident slight smile, clean-shaven. He stays fully human: human skin, "
           "human face, no animal features. @image2 is ONLY a style and lighting reference: copy its painterly cinematic 3D-illustration "
           "finish, the large glowing antique-gold ring behind the head with spokes, the deep dark teal-green mottled background, the warm "
           "golden rim light and the gold cloud-scroll embroidery. Do NOT copy the turtle from @image2: no turtle, no turtle shell, no "
           "shell armour, no scales, no long whisker moustache, no reptile eyes. ")
MYTH_AVOID = ("Avoid entirely: no snake, no serpent, no coiling dragon-snake shapes, no turtle, no tortoise, no moon, no crescent, "
              "no night-shadow or veiled hidden mood, no dark smoke, no black water. Bright, upright, noble, auspicious energy. "
              "Square 1:1 head-and-shoulders portrait, centred, ring centred behind the head. No text, no letters, no Chinese characters, "
              "no numbers, no logo, no watermark.")
MYTH = [
    ('jiutian', '九天 · 高远升腾', "Theme: the Nine Heavens — soaring, far-sighted, rising high. He wears a flowing dark teal and ivory scholar-sage "
     "robe with gold cloud-scroll embroidery and a tall elegant black-and-gold scholar's hat with upswept wing tips. Golden clouds drift "
     "upward around his shoulders, a faint high sky glow above the ring, a few golden feathers or wind ribbons lifting upward. "
     "Gaze slightly upward into the distance, visionary and calm. "),
    ('zhifu', '值符 · 领袖贵气', "Theme: the Chief Commander — leadership, nobility, authority, the one who holds the command token. He wears a "
     "regal deep teal and black official's robe with rich gold cloud embroidery and gold-trimmed collar, and the black-and-gold official "
     "hat with long side wings and a round gold ornament at the front (like the reference). He holds an ornate gold command tally "
     "token close to his chest. Gaze straight at the camera, composed, wise and commanding, slight knowing smile. "),
    ('baihu', '白虎 · 威猛果断', "Theme: the White Tiger — power, courage, decisiveness, protective strength. He wears a dark teal robe under "
     "antique-gold and white-steel ceremonial shoulder guards engraved with a white tiger head and cloud scrolls, a white tiger fur trim "
     "over one shoulder, no turtle shell. A majestic white tiger with faint golden stripes stands behind his shoulder inside the "
     "golden ring, calm and protective. Gaze straight and steady, strong jaw, confident. "),
    ('mix', '九天 + 值符 + 白虎 合一', "Theme: Nine Heavens, Chief Commander and White Tiger combined. Regal dark teal and ivory official's robe with "
     "gold cloud embroidery and gold-and-white shoulder guards engraved with a white tiger, black-and-gold official hat with winged "
     "sides. He holds a gold command tally token. A white tiger rests behind his shoulder, golden clouds rise upward around the ring. "
     "Gaze at the camera, noble, visionary and powerful, a slight knowing smile. "),
]

OUTH = {'aiImage': 'result', 'aiVideo': 'result', 'fileUpload': 'output'}

def build():
    nodes, edges, types = [], [], {}
    def node(i, t, x, y, label, config, w=None, h=None):
        n = {'id': i, 'type': t, 'position': {'x': x, 'y': y}, 'data': {'label': label, 'config': config}}
        if w: n['width'] = w; n['height'] = h; n['style'] = {'width': w, 'height': h}
        nodes.append(n); types[i] = t
    def edge(src, tgt, th):
        edges.append({'id': f'e_{src}_{tgt}_{th}', 'source': src, 'sourceHandle': OUTH.get(types.get(src)), 'target': tgt,
                      'targetHandle': th, 'type': 'deletable'})
    node('note', 'stickyNote', 420, -420, '使用说明', {'text': NOTE}, 700, 260)
    u = upload(REF)
    node('ref', 'fileUpload', 0, -420, '参考照（米色西装）', {'fileType': 'image', 'fileUrl': u, 'resultUrl': u, 'fileName': REF})
    for k, (sid, label, ar, body) in enumerate(SHEETS):
        y = k * 460
        node(f'{sid}_txt', 'textInput', 0, y, f'{label} · 提示', {'text': ID + body + SHEET + f' {ar}.'})
        node(f'{sid}_img', 'aiImage', 420, y, f'设定图 · {label}',
             {'model': 'gpt-image-2', 'gptImage2Mode': 'i2i', 'imageInputCount': 1, 'aspectRatio': ar, 'resolution': '2K',
              'gptImage2Quality': 'high', 'status': 'idle'})
        edge(f'{sid}_txt', f'{sid}_img', 'prompt'); edge('ref', f'{sid}_img', 'image-0')
    # 神化肖像区（右边）
    s = upload(STYLE_REF)
    node('note_myth', 'stickyNote', 1700, -420, '神化肖像 · 用法',
         {'text': "真人照 + 金环风格图 → 神叨叨的肖像。\n取九天 / 值符 / 白虎的象，避开螣蛇 / 太阴 / 玄武（不要乌龟、蛇、月亮、暗影）。\n"
                  "1. 先 Run「合一」一张看脸像不像。\n2. 喜欢哪个象，再 Run 那一张。\n3. 风格图只取画风、金环、墨绿底，不取乌龟。\n4. Claude 不按 Run。"}, 700, 260)
    node('style', 'fileUpload', 1280, -420, '风格参考（金环 · 只取画风）', {'fileType': 'image', 'fileUrl': s, 'resultUrl': s, 'fileName': STYLE_REF})
    for k, (mid, label, body) in enumerate(MYTH):
        y = k * 460
        node(f'{mid}_txt', 'textInput', 1280, y, f'神化肖像 · {label} · 提示', {'text': MYTH_ID + body + MYTH_AVOID})
        node(f'{mid}_img', 'aiImage', 1700, y, f'神化肖像 · {label}（1:1）',
             {'model': 'gpt-image-2', 'gptImage2Mode': 'i2i', 'imageInputCount': 2, 'aspectRatio': '1:1', 'resolution': '2K',
              'gptImage2Quality': 'high', 'status': 'idle'})
        edge(f'{mid}_txt', f'{mid}_img', 'prompt'); edge('ref', f'{mid}_img', 'image-0'); edge('style', f'{mid}_img', 'image-1')
    return nodes, edges

if __name__ == '__main__':
    nodes, edges = build()
    wid = WORKFLOW_ID if '--update' in sys.argv else None
    if wid:
        cur = call('get_workflow', workflow_id=wid); cur = cur.get('workflow', cur)
        old = {n['id']: n for n in cur['nodes']}
        for n in nodes:
            o = old.get(n['id']); oc = o['data']['config'] if o else {}
            if o and (oc.get('resultUrl') or oc.get('historyId') or oc.get('status') == 'running'):
                n['data']['config'] = oc; n['position'] = o.get('position', n['position'])
    res = call('save_workflow', **({'workflow_id': wid} if wid else {}), name=NAME, nodes=nodes, edges=edges)
    print(json.dumps({k: v for k, v in res.items() if k in ('workflow_id', 'created', 'edit_url', 'node_count', 'edge_count', 'error', 'body')}, ensure_ascii=False))
    if 'workflow_id' in res:
        v = call('validate_workflow', workflow_id=res['workflow_id'])
        print('ready_to_run', v.get('ready_to_run'), 'errors', v.get('validation', {}).get('errors'),
              'warnings', v.get('validation', {}).get('warnings'), 'empty_uploads', v.get('empty_uploads'))
