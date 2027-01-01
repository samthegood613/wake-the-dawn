# The map outside my front door: what every test needs to leave the house after davening.
END='#panel [data-v=end]'
AT=lambda k:f'#shul .tp[data-g={k}]'
def door_map(pg):
    """I tap my front door, and wait for the map."""
    pg.locator('.hs[data-h=door]').first.dispatch_event('click');pg.wait_for_selector(END,timeout=20000);pg.wait_for_timeout(500)
def go(pg,k):
    """I tap a place on it: shul, noa, work, shops or home."""
    pg.wait_for_selector(AT(k),state='attached');pg.locator(AT(k)).first.dispatch_event('click');pg.wait_for_timeout(300)
