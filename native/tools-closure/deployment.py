"""Metadata consistency and rollback model; never touches a device."""
from artifacts import digest

def compatible(required, observed, payload):
    keys=('target','bsp','runtime')
    return all(isinstance(required.get(k),str) and required[k] and required[k] == observed.get(k) for k in keys) and required.get('sha256') == digest(payload)

def select_slot(trial_results, budget, known_good):
    if type(budget) is not int or budget < 1 or not known_good:
        raise ValueError('trial budget and known-good reference required')
    for healthy in trial_results[:budget]:
        if type(healthy) is not bool:
            raise ValueError('health result must be boolean')
        if healthy:
            return 'new'
    return known_good
