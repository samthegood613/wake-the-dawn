"""The Rabbi's poses, as Artist painted them, saved as team/rabbi/stage-6-*.png.  python3 tools/rabbi_poses.py <folder>"""
import sys
from PIL import Image
for n,name in {'teach':'teaching','sit':'sitting','cup2':'kiddush-cup','dance2':'dancing','read2':'reading','walk':'walking','lulav2':'lulav','kittel2':'machzor'}.items():
    Image.open(f'{sys.argv[1]}/{n}.png').convert('RGB').save(f'team/rabbi/stage-6-{name}.png')
