/**
 * The longer, hand-written part of each tool and size page: what the tool really
 * does, results we measured, and where it falls short.
 *
 * Rules: describe what the code does today, not what we would like it to do. If a
 * tool changes, change its text here. Never turn these into a template: pages that
 * differ only by a number are what AdSense and Google treat as low value.
 *
 * Measured 28 Dec 2026 in Chrome with the functions in src/lib/image.ts and
 * src/lib/bgRemoval.ts, on the five "before" pictures in public/images.
 *
 * Node-safe: no React / browser imports (read by vite-plugin-seo.ts via content.ts).
 */
import type { Block } from './guides';

export const PAGE_DETAILS: Record<string, Block[]> = {
  '/tool/background-remover': [
    { type: 'h2', text: 'What happens when you press Remove background' },
    {
      type: 'p',
      text: 'The tool runs ISNet, an open-source model that decides, for every part of the picture, whether it belongs to the subject. The model looks at a copy scaled to 1024 × 1024 pixels. Its answer is then stretched back to the size of your photo and used as the transparency, so the cutout has the same pixel size as the original. A last step cleans the edge, because a photo taken against a blue wall leaves a thin blue rim around hair and shoulders.',
    },
    { type: 'h2', text: 'Which edge setting to use' },
    {
      type: 'ul',
      items: [
        'Clean is the default. It takes the old background colour out of the edge but leaves the edge soft, so loose hair survives. Start here.',
        'Sharp cuts two pixels further in. Use it for boxes, bottles, logos and anything with a hard outline. It can eat fine hair.',
        'Off gives you the model’s own answer with no cleaning. It is useful if you plan to finish the edge in another program.',
      ],
    },
    { type: 'h2', text: 'File sizes to expect' },
    {
      type: 'table',
      caption: 'Cutouts of the sample pictures on our home page, full pixel size, Clean edge.',
      head: ['Picture', 'Original PNG', 'Cutout as PNG', 'Cutout as WEBP'],
      rows: [
        ['Portrait, 1536 × 1024', '2.0 MB', '1.2 MB', '170 KB'],
        ['Product, 1672 × 941', '1.6 MB', '610 KB', '103 KB'],
        ['Car, 1672 × 941', '2.2 MB', '977 KB', '122 KB'],
        ['Pet, 1672 × 941', '2.0 MB', '823 KB', '125 KB'],
        ['Logo, 1672 × 941', '1.6 MB', '533 KB', '40 KB'],
      ],
    },
    {
      type: 'p',
      text: 'Both formats keep the transparency. Pick WEBP for your own website, where the smaller file loads faster, and PNG for anything you will open in Word, a design program or a print shop’s order form.',
    },
    { type: 'h2', text: 'Where it goes wrong, and how to fix it' },
    {
      type: 'ul',
      items: [
        'Glass, smoke and thin fabric: the model has to choose between subject and background, so see-through things come out solid or vanish.',
        'A subject the same colour as the wall behind it: parts of a sleeve or a white product can disappear. Open Refine cutout and paint them back with the Restore brush.',
        'Two or more people: everything the model thinks is important stays. Use the Erase brush to take someone out.',
        'Very fine detail in a very large photo: the model works at 1024 pixels, so single hairs in a 6000-pixel picture are beyond it. Crop close to the subject first and it has more to work with.',
      ],
    },
  ],

  '/tool/crop-resize': [
    { type: 'h2', text: 'Cropping and resizing are two different jobs' },
    {
      type: 'p',
      text: 'Cropping throws away the outside of the picture and leaves the rest untouched. Resizing keeps the whole picture and changes how many pixels it is made of. If a form wants 600 × 800 and your photo is wide, you need both, and in that order: crop to the shape, then scale to the size. This tool does them in one step, which is why it never stretches a face.',
    },
    { type: 'h2', text: 'How to get an exact pixel size' },
    {
      type: 'ul',
      items: [
        'Fill in both Output width and Output height, and the crop box locks to that shape. Drag it to choose what stays.',
        'Fill in only one of them and the other follows the shape of your crop.',
        'Leave both empty to keep the pixels you cropped, with no scaling at all. That is the best choice when nobody has asked for a size.',
      ],
    },
    { type: 'h2', text: 'How much of your photo each shape keeps' },
    {
      type: 'table',
      caption: 'The largest crop you can take from a 12-megapixel phone photo (4000 × 3000, held sideways).',
      head: ['Shape', 'Largest crop', 'Photo kept', 'Often used for'],
      rows: [
        ['4:3', '4000 × 3000', '100%', 'Shop listings, slides'],
        ['3:2', '4000 × 2667', '89%', '4 × 6 inch prints'],
        ['16:9', '4000 × 2250', '75%', 'Video thumbnails, screens'],
        ['1:1', '3000 × 3000', '75%', 'Profile pictures'],
        ['21:9', '4000 × 1714', '57%', 'Page banners'],
        ['2:3', '2000 × 3000', '50%', 'Posters, pins'],
        ['9:16', '1688 × 3000', '42%', 'Stories, phone wallpaper'],
      ],
    },
    {
      type: 'p',
      text: 'The last two rows are the ones that surprise people. A tall crop from a sideways photo loses half the picture or more, so if you know you need a story or a poster, turn the phone before you take the shot.',
    },
    {
      type: 'tip',
      text: 'If the output size is larger than your crop, the tool has to invent pixels and the picture turns soft. Compare the crop size with the output size before you press the button.',
    },
  ],

  '/tool/compressor': [
    { type: 'h2', text: 'What the quality number really does' },
    {
      type: 'p',
      text: 'The slider is not a percentage of anything you can see. It tells the encoder how much fine detail it may drop. The saving is steep at the top and small at the bottom, so going from 90 to 80 helps far more than going from 60 to 50, and it costs you less.',
    },
    {
      type: 'table',
      caption: 'Three sample photos saved in this tool, with no change in pixel size.',
      head: ['Setting', 'Portrait', 'Product', 'Car on a forecourt'],
      rows: [
        ['Original PNG', '2,088 KB', '1,619 KB', '2,248 KB'],
        ['JPG, 90', '206 KB', '180 KB', '352 KB'],
        ['JPG, 80', '126 KB', '118 KB', '239 KB'],
        ['JPG, 70', '95 KB', '93 KB', '191 KB'],
        ['JPG, 50', '66 KB', '69 KB', '139 KB'],
        ['WEBP, 80', '69 KB', '56 KB', '178 KB'],
      ],
    },
    {
      type: 'p',
      text: 'The car is the heaviest at every setting because the scene behind it is busy. Plain backgrounds compress well, and leaves, gravel and crowds do not. JPG 80 and WEBP 80 are not exactly the same quality, so treat the last row as a guide and look at your own picture.',
    },
    { type: 'h2', text: 'How the target size works' },
    {
      type: 'p',
      text: 'When you pick a target such as 100 KB, the tool saves the picture several times at different quality settings and keeps the largest file that still fits. If even strong compression is too big, it makes the picture 20% smaller and tries again. PNG has no quality setting, so for PNG it can only shrink the picture.',
    },
    { type: 'h2', text: 'Mistakes that cost quality' },
    {
      type: 'ul',
      items: [
        'Compressing a file that was already compressed. Go back to the original each time.',
        'Leaving a 4000-pixel photo at full size for a web page that shows it 800 pixels wide. Set Max width first, and you can keep a higher quality in fewer kilobytes.',
        'Saving a screenshot full of text as JPG. The letters get a grey haze around them. Use PNG or WEBP.',
      ],
    },
  ],

  '/tool/converter': [
    { type: 'h2', text: 'Which format should you choose?' },
    {
      type: 'table',
      caption: 'A short answer for the usual cases.',
      head: ['You want to', 'Choose', 'Why'],
      rows: [
        ['Upload a photo to a form', 'JPG', 'Nearly every form accepts it'],
        ['Put photos on your website', 'WEBP', 'Smaller files, and current browsers all open it'],
        ['Keep a clear background', 'PNG or WEBP', 'JPG has no transparency'],
        ['Edit the picture again later', 'PNG', 'Saving it again does not lose detail'],
        ['Share a screenshot with text', 'PNG', 'Letters stay sharp'],
      ],
    },
    { type: 'h2', text: 'What converting does to the file size' },
    {
      type: 'table',
      caption: 'The sample pictures from our home page, converted here at the tool’s fixed 95% quality.',
      head: ['Picture', 'PNG', 'JPG', 'WEBP'],
      rows: [
        ['Portrait', '2,088 KB', '327 KB', '259 KB'],
        ['Product', '1,619 KB', '276 KB', '154 KB'],
        ['Car', '2,248 KB', '502 KB', '427 KB'],
        ['Pet', '2,015 KB', '377 KB', '294 KB'],
        ['Logo', '1,658 KB', '306 KB', '176 KB'],
      ],
    },
    {
      type: 'p',
      text: 'It also works in reverse, and not in your favour: the 327 KB JPG portrait turned back into a PNG weighs 2,060 KB and looks exactly like the JPG. Converting to PNG protects a picture from further loss. It does not undo loss that has already happened.',
    },
    { type: 'h2', text: 'What changes and what stays' },
    {
      type: 'ul',
      items: [
        'The width and height in pixels stay the same.',
        'Transparent areas become white in a JPG, and stay transparent in PNG and WEBP.',
        'Camera details stored in the file, such as the date and the location, are not copied to the new file. That is good for privacy, but keep the original if you sort your photos by date taken.',
        'An animated picture becomes one still frame.',
        'You can add up to 50 pictures at a time.',
      ],
    },
  ],

  '/tool/upscaler': [
    { type: 'h2', text: 'What this upscaler is, and what it is not' },
    {
      type: 'p',
      text: 'This is a careful enlarger, not an AI that paints in new detail. It doubles the picture with smooth resampling, once for 2× and twice for 4×, and then sharpens the edges by the amount you choose. A little contrast and colour is added along with the sharpening. The result is larger and crisper than stretching the picture in a document, and it never invents a face, a letter or a texture that was not there.',
    },
    { type: 'h2', text: 'What you get in pixels and in print' },
    {
      type: 'table',
      caption: 'A 500 × 333 portrait enlarged here at 35% sharpness. Print widths are at 300 and 150 pixels per inch.',
      head: ['Version', 'Pixels', 'PNG', 'JPG', 'Print width'],
      rows: [
        ['Original', '500 × 333', 'not made', '29 KB', '1.7 to 3.3 in'],
        ['2×', '1000 × 666', '1,028 KB', '121 KB', '3.3 to 6.7 in'],
        ['4×', '2000 × 1332', '3,111 KB', '335 KB', '6.7 to 13.3 in'],
      ],
    },
    {
      type: 'p',
      text: 'The print column shows what the pixel count allows, not a promise about sharpness. A 4× enlargement of a tiny photo has enough pixels for a 6-inch print, but it only has the detail of the small one.',
    },
    { type: 'h2', text: 'Choosing the sharpness' },
    {
      type: 'ul',
      items: [
        '0 to 20%: portraits and skies. Strong sharpening makes skin look rough and turns noise into speckles.',
        '30 to 50%: products, buildings and most everyday photos.',
        'Above 60%: simple graphics and line art. Watch for pale halos along dark edges, and step back when you see them.',
      ],
    },
    { type: 'h2', text: 'When to skip it' },
    {
      type: 'p',
      text: 'Look for a larger original first: the photo on the camera rather than the copy from a chat app, or the logo as an SVG or PDF from whoever designed it. Any of those beats an enlargement. Do not use it to read a number plate or a blurred document either, because the information is not in the file.',
    },
  ],

  '/tool/background-editor': [
    { type: 'h2', text: 'Four kinds of background, and when each one works' },
    {
      type: 'ul',
      items: [
        'Colour: for shop listings, ID-style portraits and team pages where every picture has to match. Type or pick any colour, not only the swatches.',
        'Gradient: six ready-made blends with an angle you can turn. Good for thumbnails and announcements, too loud for product pages.',
        'Blur: keeps your real background but softens it, like a portrait lens. This is the most natural choice when the place matters and the clutter does not.',
        'Image: your own picture behind the subject. It fills the frame and is cropped from the centre, so use one at least as large as your photo.',
      ],
    },
    { type: 'h2', text: 'How to make the new background believable' },
    {
      type: 'ul',
      items: [
        'Match the light. If the sun is on the left of the face, choose a background lit from the left.',
        'Match the sharpness. A crisp person in front of a crisp landscape looks pasted on. Pick a background that is already a little out of focus.',
        'Match the height. A photo taken from above does not sit well on a street seen from eye level.',
        'Remember the shadow. The tool removes the old shadow with the old background and does not draw a new one, so objects can seem to float. A plain or blurred background hides this best.',
      ],
    },
    { type: 'h2', text: 'Saving the result' },
    {
      type: 'p',
      text: 'Once a background is in place the picture no longer needs transparency, so JPG is the sensible format. Our sample portrait on white came to 1,190 KB as PNG and 212 KB as JPG. The product photo went from 587 KB to 101 KB.',
    },
    {
      type: 'tip',
      text: 'The cutout is made once and kept while you try backgrounds. If its edge needs repair by hand, use the Background Remover instead: it has the Restore and Erase brushes, and you can add a background there too.',
    },
  ],

  '/tool/watermark': [
    { type: 'h2', text: 'Settings that suit most photos' },
    {
      type: 'table',
      caption: 'Starting points for the sliders. Adjust them while you watch the preview.',
      head: ['What you want', 'Position', 'Opacity', 'Size'],
      rows: [
        ['A quiet credit line', 'Bottom right', '50 to 70%', 'Text 24 to 36'],
        ['A client proof', 'Centre', '25 to 40%', 'Text 100 to 140'],
        ['A shop logo on listings', 'Bottom left or right', '70 to 90%', 'Logo 10 to 15%'],
        ['A cover image that will be shared', 'Bottom centre', '60 to 80%', 'Logo 15 to 20%'],
      ],
    },
    {
      type: 'p',
      text: 'The text size is measured against a picture 1000 pixels wide and scales with your photo. A size of 48 covers the same share of a small web picture and a full camera file, so the settings you like once will look the same on the next photo.',
    },
    { type: 'h2', text: 'White or dark text?' },
    {
      type: 'p',
      text: 'White is the safer choice. The tool puts a soft dark shadow behind the letters, which keeps white readable even on snow or a pale wall. Dark text gets lost in shadows and rarely works on photographs.',
    },
    { type: 'h2', text: 'Mind the file format' },
    {
      type: 'p',
      text: 'The preview is made as a PNG so nothing is lost while you adjust it, and that file is heavy. Our 327 KB sample JPG came to 2,073 KB as a watermarked PNG and 337 KB as a watermarked JPG. For photos, press the JPG button when you download.',
    },
    { type: 'h2', text: 'What a watermark can and cannot do' },
    {
      type: 'ul',
      items: [
        'It tells people whose picture it is, even after it has been copied from your page.',
        'It puts off casual reuse, most of all when it crosses the subject.',
        'It does not stop a determined person. A corner mark can be cropped away in seconds.',
        'It cannot be removed from the finished file, so keep the clean original somewhere safe.',
      ],
    },
  ],

  '/tool/batch': [
    { type: 'h2', text: 'One set of settings, up to 50 pictures' },
    {
      type: 'p',
      text: 'Choose a format and a quality, and if you like, a maximum width and a line of watermark text. Every picture gets the same treatment, in this order: resize, watermark, then one single compression at the end. File names are kept, with a new ending where the format changes, so photo-12.png becomes photo-12.jpg.',
    },
    { type: 'h2', text: 'A real example' },
    {
      type: 'p',
      text: 'We ran the five sample pictures from our home page at the default settings, JPG at 80%. Together they weighed 9.4 MB as PNG and 785 KB afterwards, a saving of about 92%, with every picture at its original pixel size. Photos that are already JPG shrink much less than that, because most of the easy saving has been made.',
    },
    { type: 'h2', text: 'Settings for common jobs' },
    {
      type: 'table',
      caption: 'Starting points. Try them on two or three pictures before you run the whole set.',
      head: ['Job', 'Format', 'Quality', 'Max width'],
      rows: [
        ['Photos for a web gallery', 'WEBP', '80%', '1600 px'],
        ['Listing photos for a shop', 'JPG', '85 to 90%', '2000 px or more'],
        ['Pictures for an email', 'JPG', '75%', '1200 px'],
        ['Screenshots for a manual', 'PNG', 'not used', 'Off'],
      ],
    },
    { type: 'h2', text: 'Good to know before a big run' },
    {
      type: 'ul',
      items: [
        'Pictures narrower than the maximum width are left at their own size. They are never enlarged.',
        'The watermark in a batch is always white text at the bottom right. For a logo or another position, use the Watermark tool.',
        'Your device does the work, one picture after another, and holds all the results in memory until the ZIP is ready. On a phone, do ten at a time.',
        'If two pictures have the same name, the second one gets a number, so nothing is overwritten.',
      ],
    },
  ],

  '/tool/social': [
    { type: 'h2', text: 'The eight sizes you get' },
    {
      type: 'table',
      caption: 'How much of your photo survives in each size when it is cropped from the centre.',
      head: ['Size', 'Pixels', 'Sideways 4:3 photo', 'Upright 3:4 photo'],
      rows: [
        ['Instagram post, square', '1080 × 1080', '75%', '75%'],
        ['Instagram portrait', '1080 × 1350', '60%', '94%'],
        ['Instagram story', '1080 × 1920', '42%', '75%'],
        ['TikTok cover', '1080 × 1920', '42%', '75%'],
        ['YouTube thumbnail', '1280 × 720', '75%', '42%'],
        ['Facebook cover', '1640 × 924', '75%', '42%'],
        ['X header', '1500 × 500', '44%', '25%'],
        ['LinkedIn banner', '1584 × 396', '33%', '19%'],
      ],
    },
    {
      type: 'p',
      text: 'Nobody’s photo suits all eight. The two banners at the bottom are so wide that an upright photo loses three quarters of itself or more. That is not a fault in the tool. It is what those shapes demand, and it is the reason to check each preview before you post.',
    },
    { type: 'h2', text: 'Choosing a photo that survives the crop' },
    {
      type: 'ul',
      items: [
        'Keep the subject near the middle. The tool always crops from the centre.',
        'Leave space around it. A tight portrait has nothing to spare for a banner.',
        'Avoid text near the edges. It is the first thing to be cut.',
        'Start from at least 1920 pixels on the long side. A smaller picture is enlarged to fill the frame and looks soft.',
      ],
    },
    { type: 'h2', text: 'When the centre is the wrong place' },
    {
      type: 'p',
      text: 'If a face is cut off in one of the previews, download the others here and make that one by hand. Open Crop & Resize, press the preset with the same name, and drag the box to where it belongs. Everything is saved as JPG at 92% quality, which keeps files light enough for these sites.',
    },
  ],

  '/youtube-thumbnail-size': [
    { type: 'h2', text: 'Design for the small version' },
    {
      type: 'p',
      text: 'You make a thumbnail at 1280 pixels, but most people meet it a few centimetres wide on a phone. Shrink your browser window until the preview is about as wide as your thumb. If you cannot read the words or tell what the picture is, neither can they. Three or four large words beat a sentence, and one face beats a group.',
    },
    { type: 'h2', text: 'Starting from a video frame or a phone photo' },
    {
      type: 'ul',
      items: [
        'A frame from a 1080p video is 1920 × 1080. It is already 16:9, so nothing is cropped and it only gets smaller and sharper.',
        'A sideways phone photo of 4000 × 3000 keeps 75% of the picture. You lose a strip at the top and the bottom.',
        'An upright phone photo keeps 42%. Take a new one with the phone sideways if you can.',
      ],
    },
  ],

  '/resize-image-for-instagram': [
    { type: 'h2', text: 'Portrait, square or landscape?' },
    {
      type: 'table',
      caption: 'The same 1080-pixel width, three shapes. The last column compares the area each one fills in the feed.',
      head: ['Shape', 'Pixels', 'Area compared with square'],
      rows: [
        ['Portrait, 4:5', '1080 × 1350', '25% more'],
        ['Square, 1:1', '1080 × 1080', 'the same'],
        ['Landscape, 1.91:1', '1080 × 566', '48% less'],
      ],
    },
    {
      type: 'p',
      text: 'An upright phone photo is almost the right shape already: going from 3:4 to 4:5 trims only about 6% off the height. A sideways photo loses 40% of its width, which is fine for a single person and bad for a group. For groups and landscapes, a sideways post that shows everyone is better than a tall one that cuts people off.',
    },
    { type: 'h2', text: 'Posting several photos together' },
    {
      type: 'p',
      text: 'Prepare every picture of a carousel in the same shape before you upload. A carousel is shown in one shape, so a picture that does not match gets cropped. Run each one through this page and they will all fit.',
    },
  ],

  '/instagram-story-size': [
    { type: 'h2', text: 'The part of the screen you can really use' },
    {
      type: 'p',
      text: 'A story is 1920 pixels tall, but if you keep the top and bottom 250 clear, the safe area is 1080 × 1420. Think of it as a slightly tall photo in the middle of the screen. Put faces, prices and dates there, and let the rest be sky, wall or colour.',
    },
    { type: 'h2', text: 'What to do with a sideways photo' },
    {
      type: 'p',
      text: 'Only 42% of a sideways 4:3 photo fits in a 9:16 crop. Before you give up more than half the picture, try one of these:',
    },
    {
      type: 'ul',
      items: [
        'Pick one subject and crop to it. A single person or a dish often looks better this way.',
        'Split a wide view into two stories, left half and right half.',
        'Leave the photo sideways and add it inside Instagram, where you can put a plain colour and text above and below it.',
      ],
    },
  ],

  '/linkedin-banner-size': [
    { type: 'h2', text: 'Why ordinary photos fight this shape' },
    {
      type: 'p',
      text: 'At 4:1 the banner is a letterbox. From a sideways 4000 × 3000 photo you keep a strip 1000 pixels high, a third of the picture. From an upright one you keep less than a fifth. Look for pictures that are naturally wide: a skyline, a desk from the front, a row of shelves, a texture, a stage seen from the back of the room.',
    },
    { type: 'h2', text: 'A banner that does some work' },
    {
      type: 'ul',
      items: [
        'Say one thing: what you do, who you help, or what you are working on.',
        'Keep it to a line of text, large enough to read on a phone.',
        'Leave the lower left empty, where your profile photo sits.',
        'Use the colours of your company or portfolio, so the page looks like one piece.',
      ],
    },
    {
      type: 'p',
      text: 'This page is for a personal profile. A company page uses a different cover size, so check LinkedIn’s own help page before making one of those.',
    },
  ],

  '/twitter-header-size': [
    { type: 'h2', text: 'Finding a good 3:1 strip in your photo' },
    {
      type: 'p',
      text: 'A sideways 4000 × 3000 photo gives a strip of 4000 × 1333, so there are plenty of pixels and the only question is which strip. Move the box up and down slowly. In landscapes the best strip usually has the horizon in its lower third. In a photo of people, choose the eyes rather than the whole head, or pick another picture.',
    },
    { type: 'h2', text: 'Header and profile picture together' },
    {
      type: 'p',
      text: 'People see both at once, so avoid the same portrait in both places. A calm header with a clear profile picture works well, and so does a detailed header with a simple logo. If your header carries a date or an offer, note when it ends. An old announcement at the top of a profile looks worse than no header.',
    },
  ],

  '/resize-image-for-etsy': [
    { type: 'h2', text: 'Will your photo reach 3000 × 2250?' },
    {
      type: 'table',
      caption: 'The largest 4:3 crop from common photo sizes, before scaling.',
      head: ['Your photo', 'Largest 4:3 crop', 'Result'],
      rows: [
        ['Phone, sideways, 4000 × 3000', '4000 × 3000', 'Shrinks to fit, stays sharp'],
        ['Phone, upright, 3000 × 4000', '3000 × 2250', 'Exact fit, 56% of the photo kept'],
        ['Camera, 6000 × 4000', '5333 × 4000', 'Shrinks to fit, stays sharp'],
        ['Saved from a chat, 1600 × 1200', '1600 × 1200', 'Enlarged almost twice, looks soft'],
      ],
    },
    {
      type: 'p',
      text: 'The last row is the common trap. Chat apps shrink photos, so copy pictures from the phone by cable, cloud folder or email at full size.',
    },
    { type: 'h2', text: 'One listing, one look' },
    {
      type: 'p',
      text: 'Shoppers see your photos side by side. Use the same shape for every picture in the listing, keep the item about the same size in each, and photograph them in the same light. Then use the extra slots for questions people would otherwise ask: the back, the clasp, the item in a hand for scale, and the packaging if it is a gift.',
    },
  ],

  '/passport-photo-2x2': [
    { type: 'h2', text: 'Placing the head correctly' },
    {
      type: 'p',
      text: 'In a 600 × 600 picture, a head between 1 and 1⅜ inches tall works out at 300 to 412 pixels from the chin to the top of the hair. As a quick check, the head should fill between half and just over two thirds of the box. Most phone photos are taken too close, so stand further back than feels natural, leave space above the hair and do the framing here.',
    },
    { type: 'h2', text: 'Printing it at the right size' },
    {
      type: 'p',
      text: 'At 600 pixels across 2 inches the photo prints at 300 pixels per inch, which is normal photo quality. The usual mistake is letting the printer choose the size. Turn off “fit to page”, set the picture to 2 × 2 inches, print on photo paper and measure it with a ruler before you cut.',
    },
    { type: 'h2', text: 'What this page does not do' },
    {
      type: 'p',
      text: 'It does not replace the background, smooth skin or judge whether the photo will be accepted. That is on purpose: US passport photos must not be digitally altered, so a poor background needs a new photo and not an edit. This is a cropping tool and not an official check.',
    },
  ],

  '/remove-background-from-logo': [
    { type: 'h2', text: 'Ask for the original file first' },
    {
      type: 'p',
      text: 'If someone designed your logo, they have it as an SVG, PDF or AI file. That version is already transparent and stays sharp at any size, so an email to them beats any tool, including this one. Use this page when the only copy left is a picture: a scan, a screenshot, or a JPG from an old website.',
    },
    { type: 'h2', text: 'Logos the AI finds difficult' },
    {
      type: 'ul',
      items: [
        'White or pale parts on a white background. The model may treat them as background. Check the preview against the checkerboard and paint them back with Refine cutout.',
        'The holes inside letters such as O, A and R. If they stay filled, open Refine cutout and erase them with a small brush.',
        'Thin taglines. The model works on a copy 1024 pixels wide, so crop close to the logo and give the small letters more room.',
      ],
    },
    {
      type: 'tip',
      text: 'Choose the Sharp edge setting for logos. They have hard outlines, and the softer setting is meant for hair.',
    },
    {
      type: 'p',
      text: 'Before you use the file, place it on a dark page and on a light one. A pale rim that nobody sees on white is obvious on black.',
    },
  ],

  '/remove-background-from-signature': [
    { type: 'h2', text: 'A photo that gives a clean result' },
    {
      type: 'ul',
      items: [
        'Use a pen with a line at least 0.7 mm wide. Thin ballpoint strokes break up.',
        'Sign larger than usual, across about half the width of the page. You can shrink it later without losing anything.',
        'Hold the phone flat above the paper, near a window, so that your hand throws no shadow.',
        'Crop away the edges of the paper and the table before you start.',
      ],
    },
    { type: 'h2', text: 'When strokes go missing' },
    {
      type: 'p',
      text: 'The model was made to find people and objects, and a signature is mostly empty paper, so it sometimes drops a light stroke or keeps a patch of paper. Open Refine cutout: Restore brings a stroke back from your photo, and Erase takes paper out of a loop. If a lot is missing, a darker pen and a tighter crop help more than brushing.',
    },
    { type: 'h2', text: 'Is a picture of a signature enough?' },
    {
      type: 'p',
      text: 'Often it is, for letters and everyday forms. It is not the same as a certificate-based digital signature, which proves who signed and that the document has not changed. For contracts, banks and government forms, ask which kind they accept. Treat the finished PNG like a key as well: do not leave it in a shared folder.',
    },
  ],

  '/product-photo-white-background': [
    { type: 'h2', text: 'Before you cut anything out' },
    {
      type: 'ul',
      items: [
        'Give the product a background of a different colour. A white mug on a white table is the hardest case there is.',
        'Light it from both sides, for example a window and a sheet of white card opposite.',
        'Step back and zoom in a little. Phones held close make the near side of a box look too big.',
        'Wipe it. Dust and fingerprints are much easier to see on pure white.',
      ],
    },
    { type: 'h2', text: 'Check the result like a marketplace would' },
    {
      type: 'p',
      text: 'The background here is exactly 255, 255, 255, and saving as JPG at 95% keeps flat white areas white. What needs your eye is the product: look for a grey shadow left under the base, a missing handle, or an edge that fades into the white. Pale products can seem to have no outline at all, and those are better photographed again on grey.',
    },
    { type: 'h2', text: 'Filling the frame' },
    {
      type: 'p',
      text: 'The editor keeps the product at the size and place it had in your photo. If it looks small, take the finished picture to Crop & Resize and choose 1:1 with the box close around the product. For the 85% that Amazon asks for, leave a margin of roughly 7 to 8% on each side. In our test the white version of a sample product photo was 101 KB as JPG and 587 KB as PNG, so upload the JPG.',
    },
  ],
};
