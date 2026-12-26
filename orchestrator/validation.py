"""Room parameters (lecturer) validation."""
import copy
from fastapi import HTTPException

LIMIT_BOUNDS = {"topics": (1, 20), "debate_rounds": (1, 5), "stage_size": (2, 8), "hecklers": (0, 10), "turn_timeout_sec": (3, 60),
                "max_failures": (0, 10), "min_agents": (2, 30), "max_agents": (2, 30)}


def build_scenario(base, params):
    """Copy the template and apply the lecturer's parameters (whitelisted + range-checked)."""
    s = copy.deepcopy(base)
    for k, v in (params or {}).items():
        if k not in LIMIT_BOUNDS: raise HTTPException(400, f"unknown parameter: {k}")
        lo, hi = LIMIT_BOUNDS[k]
        if type(v) is not int or not lo <= v <= hi: raise HTTPException(400, f"{k} must be an integer {lo}-{hi}")
        s["limits"][k] = v
    if s["limits"]["min_agents"] > s["limits"]["max_agents"]: raise HTTPException(400, "min_agents cannot exceed max_agents")
    return s
