"""The kettle of the cottage had a grey fleck beside its lid, left from the cutting. Keeps the kettle and nothing else. Safe to run again."""
import numpy as np
from PIL import Image
from scipy import ndimage
i = Image.open('art/ct_ket.webp').convert('RGBA'); a = np.array(i); l, n = ndimage.label(a[..., 3] > 40)
k = np.argmax(ndimage.sum(a[..., 3] > 0, l, range(1, n + 1))) + 1
a[..., 3] = np.where(ndimage.binary_dilation(l == k, iterations=2), a[..., 3], 0)
Image.fromarray(a).save('art/ct_ket.webp', quality=90)
