"""Build the nine-slide, screenshot-led CodeScope class presentation."""

from pathlib import Path
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

ROOT = Path(__file__).resolve().parents[1]
SHOT = ROOT / "docs" / "screenshots"
VIDEO = ROOT / "docs" / "class-demo-15s.mp4"
POSTER = ROOT / "docs" / "class-demo-poster.png"
OUTPUT = ROOT / "docs" / "CodeScope-class-presentation.pptx"

NAVY = RGBColor(27, 47, 52)
TEAL = RGBColor(35, 111, 101)
WHITE = RGBColor(255, 255, 255)
MIST = RGBColor(239, 244, 241)
GREY = RGBColor(76, 96, 99)

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)


def box(slide, x, y, w, h, fill=WHITE, line=None, radius=False):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE,
        Inches(x), Inches(y), Inches(w), Inches(h)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    shape.line.fill.background() if line is None else None
    if line is not None:
        shape.line.color.rgb = line
    return shape


def label(slide, text, x, y, w, h, size=20, color=NAVY, bold=False, align=None):
    shape = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = shape.text_frame
    tf.clear()
    tf.word_wrap = True
    tf.margin_left = Inches(0.02)
    tf.margin_right = Inches(0.02)
    tf.margin_top = Inches(0.01)
    tf.margin_bottom = Inches(0.01)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    for i, line in enumerate(text.split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = line
        p.font.name = "Aptos"
        p.font.size = Pt(size)
        p.font.bold = bold
        p.font.color.rgb = color
        p.space_after = Pt(6)
        if align:
            p.alignment = align
    return shape


def screenshot(slide, name, x, y, w, h):
    path = SHOT / name
    from PIL import Image
    iw, ih = Image.open(path).size
    target = w / h
    actual = iw / ih
    pic = slide.shapes.add_picture(str(path), Inches(x), Inches(y), width=Inches(w), height=Inches(h))
    if actual > target:
        visible = target / actual
        pic.crop_left = pic.crop_right = (1 - visible) / 2
    else:
        visible = actual / target
        pic.crop_top = pic.crop_bottom = (1 - visible) / 2
    return pic


def base(title, number, speaker, section):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    box(slide, 0, 0, 13.333, 7.5, WHITE)
    box(slide, 0, 0, 0.12, 7.5, TEAL)
    label(slide, title, 0.68, 0.40, 11.9, 0.72, 28, NAVY, True)
    box(slide, 0.70, 1.25, 11.93, 0.025, TEAL)
    label(slide, f"{section}  |  {speaker}", 0.70, 7.06, 9.4, 0.23, 10, GREY)
    label(slide, f"{number:02d} / 09", 11.8, 7.06, 0.8, 0.23, 10, GREY, align=PP_ALIGN.RIGHT)
    return slide


def notes(slide, text):
    slide.notes_slide.notes_text_frame.text = text


slide = base("CodeScope", 1, "Jianny Caraballo", "Problem and requirements")
screenshot(slide, "welcome.png", 6.25, 1.55, 6.05, 4.90)
label(slide, "Understand Java one step at a time.", 0.72, 1.85, 5.0, 1.15, 31, NAVY, True)
label(slide, "CodeScope is a website that guides beginners through short, prepared Java examples. It shows what changes as each line runs.", 0.72, 3.25, 5.0, 1.85, 21)
label(slide, "Vinny Pronel  |  Jianny Caraballo  |  Roberto Tirado\nCPS*4301  |  Dr. Li  |  December 17, 2026", 0.72, 5.50, 5.2, 0.68, 14, GREY)
notes(slide, "Jianny: Introduce the team and say CodeScope helps beginning Java students follow what a short program is doing. The image is the actual welcome screen.")

slide = base("Why beginners lose track", 2, "Jianny Caraballo", "Problem and requirements")
screenshot(slide, "lesson.png", 6.05, 1.55, 6.30, 4.95)
label(slide, "A student may understand each line but still forget the current value.", 0.72, 1.80, 4.9, 1.55, 25, NAVY, True)
label(slide, "Assignments change values. Conditions choose a path. Loops repeat work. CodeScope slows the example down so the student can see each change.", 0.72, 3.70, 4.95, 2.05, 20)
notes(slide, "Jianny: Point to the highlighted Java line in the screenshot. Explain that tracing means following the program one action at a time and seeing the current values.")

slide = base("What the first version needed", 3, "Jianny Caraballo", "Problem and requirements")
screenshot(slide, "dashboard.png", 6.10, 1.55, 6.24, 4.95)
label(slide, "Access", 0.72, 1.72, 4.95, 0.45, 23, TEAL, True)
label(slide, "Enter the local demo or sign in, choose a level, and browse four topics.", 0.72, 2.19, 5.0, 0.75, 18)
label(slide, "Guided lessons", 0.72, 3.10, 4.95, 0.45, 23, TEAL, True)
label(slide, "See the current line, answer a question, and get feedback before advancing.", 0.72, 3.57, 5.0, 0.75, 18)
label(slide, "Saved progress", 0.72, 4.48, 4.95, 0.45, 23, TEAL, True)
label(slide, "Return to a lesson and keep earned points and badges.", 0.72, 4.95, 5.0, 0.75, 18)
notes(slide, "Jianny: These are requirements, not access codes. There is no class code to enter. The screenshot is the real dashboard.")

slide = base("A student starts the lesson", 4, "Roberto Tirado", "Student experience")
label(slide, "Watch the 15-second student walkthrough on this slide.", 0.72, 1.48, 11.9, 0.62, 21, NAVY, True)
label(slide, "Start your learning journey  >  Explore the demo  >  Beginner  >  Let’s start learning", 0.72, 2.17, 11.9, 0.52, 17, GREY)
if VIDEO.exists() and POSTER.exists():
    slide.shapes.add_movie(str(VIDEO), Inches(2.27), Inches(2.95), Inches(8.80), Inches(3.73), poster_frame_image=str(POSTER), mime_type="video/mp4")
    label(slide, "Click the video to play in PowerPoint.", 2.30, 6.69, 8.75, 0.25, 12, GREY, align=PP_ALIGN.CENTER)
else:
    screenshot(slide, "dashboard.png", 2.27, 2.95, 8.80, 3.73)
    label(slide, "Student walkthrough video is a separate file in docs.", 2.30, 6.69, 8.75, 0.25, 12, GREY, align=PP_ALIGN.CENTER)
notes(slide, "Roberto: Click the embedded video. It shows a real visit to the local demo, a level choice, and the start of a lesson. No password is needed. If video playback fails, read the path at the top of the slide and continue.")

slide = base("The learning loop", 5, "Roberto Tirado", "Student experience")
screenshot(slide, "lesson.png", 6.02, 1.55, 6.35, 4.96)
label(slide, "1. See the current Java line.", 0.72, 1.75, 4.95, 0.73, 22, NAVY, True)
label(slide, "2. Check the current variable values.", 0.72, 2.75, 4.95, 0.73, 22, NAVY, True)
label(slide, "3. Predict the answer and read feedback.", 0.72, 3.75, 4.95, 0.73, 22, NAVY, True)
label(slide, "The first wrong answer gives a hint. A second wrong answer reveals and explains the answer, so the student can continue.", 0.72, 5.05, 4.95, 1.12, 17, GREY)
notes(slide, "Roberto: Point to the highlighted code, variable card, and question. The student cannot skip an unresolved question. There are four prepared lessons: Variables, If/else, Loops, and Methods.")

slide = base("Four lessons and lasting progress", 6, "Roberto Tirado", "Student experience")
screenshot(slide, "completion.png", 6.02, 1.55, 6.35, 4.96)
label(slide, "Variables, If/else, Loops, and Methods are complete guided lessons.", 0.72, 1.78, 4.95, 1.48, 23, NAVY, True)
label(slide, "A completed lesson awards 100 points once. Badges mark milestones. Replaying a lesson does not add points again.", 0.72, 3.49, 4.95, 1.35, 19)
label(slide, "We built the app in stages: the core screens, lesson interaction, then saved progress and quality checks.", 0.72, 5.15, 4.95, 1.07, 17, GREY)
notes(slide, "Roberto: This screenshot is the real completion screen. The stages describe the implementation order. Do not claim formal sprint meetings unless the team has records of them.")

slide = base("How the app saves progress", 7, "Vinny Pronel", "Engineering and results")
screenshot(slide, "dashboard.png", 6.05, 1.55, 6.30, 4.95)
label(slide, "Prepared lesson content", 0.72, 1.72, 4.95, 0.58, 22, TEAL, True)
label(slide, "The app reads each Java event, question, answer, and explanation from lesson data.", 0.72, 2.30, 5.0, 0.88, 18)
label(slide, "Progress rules", 0.72, 3.25, 4.95, 0.58, 22, TEAL, True)
label(slide, "They control the next step, completion, points, and badges.", 0.72, 3.84, 5.0, 0.77, 18)
label(slide, "Two saving modes", 0.72, 4.72, 4.95, 0.58, 22, TEAL, True)
label(slide, "Demo progress stays in this browser. Signed-in progress goes to Supabase, with a rule that limits each account to its own record.", 0.72, 5.28, 5.0, 0.95, 17)
notes(slide, "Vinny: Explain the architecture in ordinary words. Prepared lesson data feeds the screen, progress rules decide what happens next, and a saving layer stores progress in the browser or Supabase. The app does not run arbitrary Java code.")

slide = base("What we tested", 8, "Vinny Pronel", "Engineering and results")
screenshot(slide, "lesson.png", 6.05, 1.55, 6.30, 4.95)
label(slide, "10 logic tests passed", 0.72, 1.82, 4.95, 0.57, 24, NAVY, True)
label(slide, "They check answer feedback, step rules, lesson completion, and rewards.", 0.72, 2.43, 5.0, 0.88, 18)
label(slide, "8 browser tests passed", 0.72, 3.52, 4.95, 0.57, 24, NAVY, True)
label(slide, "They click through the site and include accessibility checks.", 0.72, 4.12, 5.0, 0.88, 18)
label(slide, "Two test accounts saved separate progress. Attempts to read or change the other account’s record were blocked.", 0.72, 5.30, 5.0, 1.00, 17, GREY)
notes(slide, "Vinny: These are executed checks, not a claim of 100 percent coverage. The test records are in the repository. A wrong answer and a blocked skip are examples of negative tests.")

slide = base("Working classroom build and next steps", 9, "Vinny Pronel", "Engineering and results")
screenshot(slide, "completion.png", 6.02, 1.55, 6.35, 4.96)
label(slide, "The four lessons, feedback, rewards, and saved progress work in the classroom build.", 0.72, 1.78, 4.95, 1.58, 22, NAVY, True)
label(slide, "Before a broader release, we still need public sign-up checks, a second-device test, beginner feedback, and hosting.", 0.72, 3.67, 4.95, 1.48, 19)
label(slide, "The assignment also requires a final paper PDF and a narrated demo video.", 0.72, 5.39, 4.95, 0.80, 17, GREY)
notes(slide, "Vinny: Close with verified results and honest limits. The provided assignment template requires a separate recorded demo video, slides, paper, and class presentation. It does not explicitly require a live software demo in class.")

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
prs.save(str(OUTPUT))
print(f"Saved {OUTPUT} with {len(prs.slides)} slides; embedded video: {VIDEO.exists() and POSTER.exists()}")
