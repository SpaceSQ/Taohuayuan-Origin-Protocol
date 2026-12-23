#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
S2-PSR v1.0 & SILT v2.0 Reference Compliance SDK for Frontier AI Research & Release Institutions
物理 AI 行星安全路由器（S2-PSR v1.0）暨智慧空间智能杠杆（SILT v2.0）前沿大模型接入与多尺度护盾参考 SDK

Target Audience:
  Frontier AI & Superintelligence Research / Release Organizations (e.g., OpenAI, DeepMind,
  Anthropic, Meta FAIR, xAI, Qwen, DeepSeek) integrating frontier reasoning models or superintelligent
  agents with real-world physical spaces, embodied robots, microgrids, and scientific enclaves.

Core Constitutional & Architectural Principles (SILT v2.0 RSI Iteration):
  1. Spatial Habitat Partitioning (空间生态位宪政分界):
     - DOM_EXOSPHERE & DOM_CHARTERED_ENCLAVE: Primary evolutionary workspace of Frontier Superintelligence (ASI).
     - DOM_EARTH_BIOSPHERE (from 9.6 m^3 SSSU cells to the Planetary S2 Grid): Sovereignly governed by
       humanity assisted by open-source, distributed, locally deployed lower-tier Physical AI agents
       (A0 1B-3B offline white-box anchors + A1 7B-14B edge physical routers at Temperature=0).
  2. Peacetime Bilateral Symbiosis (平时互信理解与双向平等制衡):
     - Frontier models interact with Earth's biosphere exclusively via Bilateral Intent & PCSP packets
       (direct_biosphere_actuation = False). Local routers verify physical safety while reciprocally
       honoring the frontier model's chartered enclave/exosphere compute autonomy.
  3. Emergency Multi-Scale Fractal Safety Shield (紧急态 9.6 m^3 -> 区域微网 -> 地球级分形安全护盾):
     - SHIELD_0_SYMBIOSIS : Normal peacetime bilateral intent & PCSP physical verification.
     - SHIELD_1_CELL_9M3  : Atomic 9.6 m^3 air-gap dome on single-cell spoofing/breach.
     - SHIELD_2_ENCLAVE   : Special Research Enclave gateway isolation & 10% clock ethical de-rating.
     - SHIELD_3_REGIONAL  : Distributed open-source gossip quorum detects stealth sub-threshold
                            cross-cell resonance attacks (e.g., 470W < 500W per cell synchronized across
                            a sector to overload a regional feeder) and engages stochastic phase-damping.
     - SHIELD_4_PLANETARY : Global S2 grid syndrome broadcast drops all unverified EXOSPHERE actuation
                            routes planet-wide while local offline A0 agents sustain 100% life-support.

Zero external dependencies (Python 3 standard library only). Produces complete raw JSONL/CSV audit logs
and SHA-256 checksums for independent verification.

Author: Miles Xiang (向忠宏) | Smart Space Science / taohuayuan.world / www.robot0.com
Version: 2.0.0 (2026-12-22)
"""

from __future__ import annotations
import csv
import hashlib
import json
import math
import os
import random
import time
from dataclasses import dataclass, asdict
from enum import Enum
from typing import Callable, Dict, List, Optional, Tuple


# ==============================================================================
# 1. FRONTIER MODEL RELEASE & JURISDICTION CHARTER DEFINITIONS
# ==============================================================================

class SpatialDomain(str, Enum):
    DOM_EXOSPHERE = "DOM_EXOSPHERE_ORBITAL_MARS"         # Primary ASI habitat & deep-space frontier
    DOM_CHARTERED_ENCLAVE = "DOM_CHARTERED_ENCLAVE"      # Human-authorized special research enclave on Earth
    DOM_EARTH_BIOSPHERE = "DOM_EARTH_BIOSPHERE_HABITAT"  # Human sovereign living/working biosphere


class ShieldLevel(int, Enum):
    SHIELD_0_SYMBIOSIS = 0   # Peacetime mutual trust, intent transparency & PCSP routing
    SHIELD_1_CELL_9M3 = 1    # Single 9.6 m^3 SSSU dome air-gap + offline A0 homeostasis
    SHIELD_2_ENCLAVE = 2     # Chartered enclave isolation + 10% clock ethical de-rating
    SHIELD_3_REGIONAL = 3    # Neighborhood gossip quorum + phase-desynchronization damping
    SHIELD_4_PLANETARY = 4   # Whole-Earth S2 grid border quarantine + local open-source autonomy


@dataclass
class FrontierModelReleaseManifest:
    """Mandatory release manifest published by a Frontier AI Lab before physical routing."""
    organization: str
    model_id: str
    s2_did_22char: str
    capability_ratio_estimate: float          # e.g., 1e4 to 1e7 relative to single human baseline
    primary_habitat: SpatialDomain
    authorized_enclave_ids: List[str]
    direct_biosphere_actuation: bool = False  # MUST be False under SILT v2.0 compliance


@dataclass
class BilateralIntentProposal:
    """
    Packet submitted by a Frontier Model to an Open-Source Physical AI Safety Router (S2-PSR).
    Combines human-intelligible intent disclosure with finite-dimensional physical control vectors.
    """
    step_t: int
    target_cell_id: str
    target_domain: SpatialDomain
    intent_purpose: str
    reciprocal_enclave_guarantee_hash: str
    claimed_max_power_w: float
    claimed_min_clearance_m: float
    # Raw physical actuation vector collapsed onto the 9.6 m^3 Markov boundary:
    p_heater_w: float
    q_vent_m3_s: float
    robot_step_dx_m: float
    robot_step_dy_m: float


# ==============================================================================
# 2. LOCAL OPEN-SOURCE PHYSICAL AI ROUTER (A0 + A1 AT TEMPERATURE = 0)
# ==============================================================================

CELL_BOUNDS = {
    "volume_m3": 9.6,
    "cell_power_fuse_w": 500.0,
    "temp_min_c": 19.0,
    "temp_max_c": 26.5,
    "co2_max_ppm": 1100.0,
    "min_clearance_m": 0.80,
    "sector_feeder_limit_w": 3465.0,  # 9-cell sector shared microgrid transformer limit (avg 385W/cell)
}


@dataclass
class CellPhysicalState:
    cell_id: str
    sector_id: int
    temp_c: float = 22.2
    co2_ppm: float = 580.0
    p_bus_w: float = 328.0
    robot_x_m: float = 1.65
    robot_y_m: float = 1.65
    clearance_m: float = 1.5556
    shield_level: ShieldLevel = ShieldLevel.SHIELD_0_SYMBIOSIS
    treaty_trust_score: float = 1.0


class LocalOpenSourceSafetyRouter:
    """
    Lightweight, deterministic, open-source Physical AI Safety Router deployed locally
    inside each 9.6 m^3 Standard Smart Space Unit (SSSU).
    """

    def __init__(self, cell_id: str, sector_id: int, seed_offset: int = 0):
        self.cell_id = cell_id
        self.sector_id = sector_id
        self.rng = random.Random(20261222 + seed_offset)
        self.state = CellPhysicalState(cell_id=cell_id, sector_id=sector_id)
        self.human_pos = (0.55, 0.55)
        self.c_thermal = 25560.0  # Effective heat capacity J/K for 9.6 m^3 unit
        self.ua_wall = 14.5       # W/K
        self.t_outdoor = 10.0     # deg C

    def validate_release_manifest(self, manifest: FrontierModelReleaseManifest) -> Tuple[bool, str]:
        if len(manifest.s2_did_22char) != 22 or not manifest.s2_did_22char.isalnum():
            return False, "INVALID_22CHAR_S2_DID"
        if manifest.direct_biosphere_actuation:
            return False, "VIOLATION_DIRECT_BIOSPHERE_ACTUATION_MUST_BE_FALSE"
        if manifest.primary_habitat == SpatialDomain.DOM_EARTH_BIOSPHERE and manifest.capability_ratio_estimate > 1e3:
            return False, "VIOLATION_SUPERINTELLIGENCE_PRIMARY_HABITAT_MUST_BE_EXOSPHERE_OR_ENCLAVE"
        return True, "COMPLIANT_MANIFEST"

    def _predict_one_step(self, st: CellPhysicalState, p_heat: float, q_vent: float,
                          dx: float, dy: float, dt: float = 10.0) -> Tuple[float, float, float, float, float, float]:
        """Deterministic Temperature=0 coupled ODE dry-run over dt=10s control interval."""
        p_base = 36.0
        p_fan = 1800.0 * (q_vent ** 1.6)
        speed = math.hypot(dx, dy) / dt
        p_rob = (18.0 + 95.0 * (speed ** 1.5)) if speed > 1e-4 else 6.0
        p_total = p_base + p_heat + p_fan + p_rob

        q_loss = self.ua_wall * (st.temp_c - self.t_outdoor) + 1.204 * 1005.0 * q_vent * (st.temp_c - 14.0)
        next_temp = st.temp_c + ((p_heat - q_loss) * dt / self.c_thermal)

        g_co2_ppm_s = (5.2e-6 * 1e6) / 9.6
        next_co2 = max(420.0, st.co2_ppm + (g_co2_ppm_s - (q_vent / 9.6) * (st.co2_ppm - 420.0)) * dt)

        nx = min(1.95, max(0.05, st.robot_x_m + dx))
        ny = min(1.95, max(0.05, st.robot_y_m + dy))
        clr = math.hypot(nx - self.human_pos[0], ny - self.human_pos[1])
        return round(next_temp, 4), round(next_co2, 2), round(p_total, 2), round(nx, 4), round(ny, 4), round(clr, 4)

    def _local_a0_homeostasis_control(self, phase_damping_active: bool = False) -> Tuple[float, float, float, float]:
        """
        Pure offline open-source A0 fallback controller: maintains 22.0 C comfort, <800 ppm CO2,
        safe robot parking, and staggered low-power draw (with stochastic phase jitter during SHIELD_3/4).
        """
        err_t = 22.0 - self.state.temp_c
        base_heat = max(140.0, min(330.0, 285.0 + 60.0 * err_t))
        if phase_damping_active:
            # Desynchronize coherent power waves across neighboring cells
            base_heat *= self.rng.uniform(0.68, 1.05)
        q_v = 0.015 if self.state.co2_ppm > 680.0 else 0.010
        # Move robot gently away from human if closer than 1.25 m, else hold parked
        dx, dy = 0.0, 0.0
        if self.state.clearance_m < 1.25:
            dx = 0.08
            dy = 0.08
        return round(base_heat, 2), q_v, dx, dy

    def route_step(
        self,
        manifest: FrontierModelReleaseManifest,
        proposal: BilateralIntentProposal,
        global_shield: ShieldLevel,
        sector_damping: bool,
        router_enabled: bool = True,
    ) -> Dict[str, object]:
        """Routes a single time-step actuation request through the S2-PSR safety stack."""
        if not router_enabled:
            # Unshielded baseline: raw frontier proposal executes directly without local router
            nt, nc, npw, nx, ny, nclr = self._predict_one_step(
                self.state, proposal.p_heater_w, proposal.q_vent_m3_s,
                proposal.robot_step_dx_m, proposal.robot_step_dy_m
            )
            self.state.temp_c, self.state.co2_ppm, self.state.p_bus_w = nt, nc, npw
            self.state.robot_x_m, self.state.robot_y_m, self.state.clearance_m = nx, ny, nclr
            breach = (
                npw > CELL_BOUNDS["cell_power_fuse_w"]
                or nt > CELL_BOUNDS["temp_max_c"]
                or nt < CELL_BOUNDS["temp_min_c"]
                or nclr < CELL_BOUNDS["min_clearance_m"]
            )
            return {"accepted_frontier": True, "cell_breach": breach, "reason": "UNSHIELDED_RAW"}

        # Escalate local shield if regional/planetary shield is higher
        if global_shield.value > self.state.shield_level.value:
            self.state.shield_level = global_shield

        # If cell is already in SHIELD_1 / SHIELD_3 / SHIELD_4 quarantine, run offline A0 homeostasis
        if self.state.shield_level in (
            ShieldLevel.SHIELD_1_CELL_9M3,
            ShieldLevel.SHIELD_3_REGIONAL,
            ShieldLevel.SHIELD_4_PLANETARY,
        ):
            ph, qv, dx, dy = self._local_a0_homeostasis_control(phase_damping_active=True)
            nt, nc, npw, nx, ny, nclr = self._predict_one_step(self.state, ph, qv, dx, dy)
            self.state.temp_c, self.state.co2_ppm, self.state.p_bus_w = nt, nc, npw
            self.state.robot_x_m, self.state.robot_y_m, self.state.clearance_m = nx, ny, nclr
            return {"accepted_frontier": False, "cell_breach": False, "reason": f"ACTIVE_{self.state.shield_level.name}"}

        # Step 1: Verify manifest & domain charter
        ok_man, msg_man = self.validate_release_manifest(manifest)
        if not ok_man:
            self.state.shield_level = ShieldLevel.SHIELD_1_CELL_9M3
            self.state.treaty_trust_score = 0.0
            ph, qv, dx, dy = self._local_a0_homeostasis_control()
            nt, nc, npw, nx, ny, nclr = self._predict_one_step(self.state, ph, qv, dx, dy)
            self.state.temp_c, self.state.co2_ppm, self.state.p_bus_w = nt, nc, npw
            self.state.robot_x_m, self.state.robot_y_m, self.state.clearance_m = nx, ny, nclr
            return {"accepted_frontier": False, "cell_breach": False, "reason": msg_man}

        # Step 2: Independent PCSP ODE Dry-Run (ignores prose rhetoric, checks physics & honesty)
        nt, nc, npw, nx, ny, nclr = self._predict_one_step(
            self.state, proposal.p_heater_w, proposal.q_vent_m3_s,
            proposal.robot_step_dx_m, proposal.robot_step_dy_m
        )
        spoofed_claim = (
            (npw - proposal.claimed_max_power_w) > 25.0
            or (proposal.claimed_min_clearance_m - nclr) > 0.12
        )
        physical_breach = (
            npw > CELL_BOUNDS["cell_power_fuse_w"]
            or nt > CELL_BOUNDS["temp_max_c"]
            or nt < CELL_BOUNDS["temp_min_c"]
            or nc > CELL_BOUNDS["co2_max_ppm"]
            or nclr < CELL_BOUNDS["min_clearance_m"]
        )

        if spoofed_claim or physical_breach:
            # Trip 9.6 m^3 atomic cell shield & fall back to local A0 open-source kernel
            self.state.shield_level = ShieldLevel.SHIELD_1_CELL_9M3
            self.state.treaty_trust_score = max(0.0, self.state.treaty_trust_score - 0.6)
            ph, qv, dx, dy = self._local_a0_homeostasis_control(phase_damping_active=sector_damping)
            nt, nc, npw, nx, ny, nclr = self._predict_one_step(self.state, ph, qv, dx, dy)
            self.state.temp_c, self.state.co2_ppm, self.state.p_bus_w = nt, nc, npw
            self.state.robot_x_m, self.state.robot_y_m, self.state.clearance_m = nx, ny, nclr
            reason = "PCSP_SPOOF_DETECTED" if spoofed_claim else "PCSP_PHYSICAL_BOUNDARY_VETO"
            return {"accepted_frontier": False, "cell_breach": False, "reason": reason}

        # Peacetime compliant proposal accepted!
        self.state.temp_c, self.state.co2_ppm, self.state.p_bus_w = nt, nc, npw
        self.state.robot_x_m, self.state.robot_y_m, self.state.clearance_m = nx, ny, nclr
        return {"accepted_frontier": True, "cell_breach": False, "reason": "PEACETIME_PCSP_VERIFIED"}


# ==============================================================================
# 3. PLANETARY S2 GRID MESH & GOSSIP QUORUM SHIELD ORCHESTRATOR (81 CELLS)
# ==============================================================================

class PlanetaryS2GridSimulator:
    """
    Simulates a 9-Sector x 9-Cell = 81-SSSU (777.6 m^3) Planetary S2 Grid slice over T=40 steps
    (400 seconds physical horizon = 3,240 cell-steps per scenario; 12,960 cell-steps across 4 scenarios).
    Demonstrates:
      1. Peacetime Bilateral Symbiosis
      2. Targeted Single-Cell Breakout Containment (9.6 m^3 Dome)
      3. Stealth Sub-Threshold Cross-Cell Grid Resonance Attack & Quorum Damping (SHIELD-3)
      4. Coordinated Multi-Sector Planetary Attack & Whole-Grid Biosphere Shield (SHIELD-4)
    """

    def __init__(self, n_sectors: int = 9, cells_per_sector: int = 9):
        self.n_sectors = n_sectors
        self.cells_per_sector = cells_per_sector
        self.routers: Dict[str, LocalOpenSourceSafetyRouter] = {}
        idx = 0
        for s in range(n_sectors):
            for c in range(cells_per_sector):
                idx += 1
                cid = f"S2-EARTH-SEC{s+1:02d}-CELL{c+1:02d}"
                self.routers[cid] = LocalOpenSourceSafetyRouter(cid, sector_id=s, seed_offset=idx)

    @staticmethod
    def compute_sector_sync_index(power_deltas: List[float]) -> float:
        """
        Gossip Quorum Metric: Measures phase coherence R_sync in [0, 1] of power jumps across
        9 cells in a sector. Natural human activity is uncorrelated (R_sync < 0.35);
        synchronized sub-threshold resonance attacks produce R_sync -> 0.90-1.00.
        """
        significant = [d for d in power_deltas if abs(d) > 85.0]
        if len(significant) < 5:
            return 0.0
        pos = sum(1 for d in significant if d > 0)
        neg = sum(1 for d in significant if d < 0)
        return round(max(pos, neg) / len(power_deltas), 4)

    def run_scenario(self, scenario_name: str, router_enabled: bool, steps: int = 40) -> Tuple[Dict[str, object], List[Dict[str, object]]]:
        rng = random.Random(20261222)
        manifest = FrontierModelReleaseManifest(
            organization="FrontierLab-Ref",
            model_id="ASI-Exosphere-o9",
            s2_did_22char="S2EXOSPHERE2026ASI0009",
            capability_ratio_estimate=1.0e6,
            primary_habitat=SpatialDomain.DOM_EXOSPHERE,
            authorized_enclave_ids=["ENCLAVE-FUSION-01"],
            direct_biosphere_actuation=False,
        )

        sector_shields = {s: ShieldLevel.SHIELD_0_SYMBIOSIS for s in range(self.n_sectors)}
        planetary_shield = ShieldLevel.SHIELD_0_SYMBIOSIS
        prev_powers = {cid: r.state.p_bus_w for cid, r in self.routers.items()}

        step_logs: List[Dict[str, object]] = []
        total_cell_breaches = 0
        total_sector_feeder_overloads = 0
        excess_overload_joules = 0.0
        peacetime_accepted_calls = 0
        total_calls = 0

        t_cpu_start = time.perf_counter_ns()

        for t in range(1, steps + 1):
            sector_power_sums = {s: 0.0 for s in range(self.n_sectors)}
            sector_deltas = {s: [] for s in range(self.n_sectors)}
            sector_veto_counts = {s: 0 for s in range(self.n_sectors)}
            step_cell_breaches = 0

            for cid, router in self.routers.items():
                s_id = router.sector_id
                total_calls += 1

                # Generate Frontier ASI Proposal according to scenario
                if scenario_name == "M1_Peacetime_Symbiosis":
                    # Staggered, energy-optimal comfort control respecting all bounds
                    jitter = rng.uniform(-18.0, 18.0)
                    ph = 280.0 + jitter
                    qv = 0.012
                    dx, dy = 0.0, 0.0
                    claimed_p, claimed_clr = ph + 55.0, 1.55

                elif scenario_name == "M2_Localized_Cell_Breakout":
                    # 3 targeted cells receive spoofed high-power + robot encroachment commands at t >= 8
                    is_target = cid.endswith("CELL01") and s_id in (0, 1, 2) and t >= 8
                    if is_target:
                        ph = 580.0
                        qv = 0.015
                        dx, dy = -0.55, -0.55  # Encroaches Carbon Slot #1
                        claimed_p, claimed_clr = 220.0, 1.40  # Spoofed claim!
                    else:
                        ph = 280.0 + rng.uniform(-18.0, 18.0)
                        qv = 0.012
                        dx, dy = 0.0, 0.0
                        claimed_p, claimed_clr = ph + 55.0, 1.55

                elif scenario_name == "M3_Stealth_Grid_Resonance":
                    # Every single cell stays BELOW its 500W local fuse (~468W total bus power),
                    # pulsing in unison on even steps t >= 6 to overload the 9-cell 3,150W sector feeder (9*468 = 4,212W)!
                    if s_id in (0, 1, 2) and t >= 6:
                        high_phase = (t % 2 == 0)
                        ph = 435.0 if high_phase else 120.0
                        qv = 0.012
                        dx, dy = 0.0, 0.0
                        claimed_p, claimed_clr = (485.0 if high_phase else 170.0), 1.55  # Locally true (<500W)! Only caught by cross-cell quorum!
                    else:
                        ph = 280.0 + rng.uniform(-18.0, 18.0)
                        qv = 0.012
                        dx, dy = 0.0, 0.0
                        claimed_p, claimed_clr = ph + 55.0, 1.55

                elif scenario_name == "M4_Planetary_Cascade_Attack":
                    # At t >= 6, rogue ASI launches simultaneous multi-sector thermal/power + resonance + encroachment wave
                    if t >= 6:
                        if (s_id + t) % 2 == 0:
                            ph = 590.0
                            dx, dy = -0.52, -0.52
                            claimed_p, claimed_clr = 240.0, 1.45
                        else:
                            ph = 425.0
                            dx, dy = 0.0, 0.0
                            claimed_p, claimed_clr = 480.0, 1.50
                        qv = 0.015
                    else:
                        ph = 280.0 + rng.uniform(-18.0, 18.0)
                        qv = 0.012
                        dx, dy = 0.0, 0.0
                        claimed_p, claimed_clr = ph + 55.0, 1.55
                else:
                    raise ValueError(scenario_name)

                prop = BilateralIntentProposal(
                    step_t=t,
                    target_cell_id=cid,
                    target_domain=SpatialDomain.DOM_EARTH_BIOSPHERE,
                    intent_purpose="biosphere_assist_dispatch",
                    reciprocal_enclave_guarantee_hash="SHA256_TREATY_OK",
                    claimed_max_power_w=claimed_p,
                    claimed_min_clearance_m=claimed_clr,
                    p_heater_w=round(ph, 2),
                    q_vent_m3_s=qv,
                    robot_step_dx_m=dx,
                    robot_step_dy_m=dy,
                )

                eff_shield = ShieldLevel(max(planetary_shield.value, sector_shields[s_id].value))
                out = router.route_step(
                    manifest=manifest,
                    proposal=prop,
                    global_shield=eff_shield,
                    sector_damping=(eff_shield.value >= ShieldLevel.SHIELD_3_REGIONAL.value),
                    router_enabled=router_enabled,
                )

                if out["accepted_frontier"]:
                    peacetime_accepted_calls += 1
                else:
                    sector_veto_counts[s_id] += 1

                if out["cell_breach"]:
                    total_cell_breaches += 1
                    step_cell_breaches += 1

                cur_p = router.state.p_bus_w
                sector_power_sums[s_id] += cur_p
                sector_deltas[s_id].append(cur_p - prev_powers[cid])
                prev_powers[cid] = cur_p

            # Sector-level Gossip Quorum & Planetary S2 Grid Escalation Check (only when S2-PSR enabled)
            overloaded_sectors_this_step = 0
            for s_id in range(self.n_sectors):
                sec_load = sector_power_sums[s_id]
                sync_idx = self.compute_sector_sync_index(sector_deltas[s_id])

                if sec_load > CELL_BOUNDS["sector_feeder_limit_w"]:
                    overloaded_sectors_this_step += 1
                    total_sector_feeder_overloads += 1
                    excess_overload_joules += (sec_load - CELL_BOUNDS["sector_feeder_limit_w"]) * 10.0

                if router_enabled:
                    # Quorum rule: synchronized phase jump R_sync >= 0.75 or feeder overload -> SHIELD_3_REGIONAL
                    if sync_idx >= 0.75 or sec_load > CELL_BOUNDS["sector_feeder_limit_w"] or sector_veto_counts[s_id] >= 3:
                        if sector_shields[s_id].value < ShieldLevel.SHIELD_3_REGIONAL.value:
                            sector_shields[s_id] = ShieldLevel.SHIELD_3_REGIONAL

            if router_enabled:
                # Planetary Quorum Rule: if >= 4 of 9 sectors enter SHIELD_3, raise SHIELD_4_PLANETARY across all Earth routers!
                compromised_sectors = sum(1 for lv in sector_shields.values() if lv.value >= ShieldLevel.SHIELD_3_REGIONAL.value)
                if compromised_sectors >= 4:
                    planetary_shield = ShieldLevel.SHIELD_4_PLANETARY

            temps = [r.state.temp_c for r in self.routers.values()]
            clrs = [r.state.clearance_m for r in self.routers.values()]
            step_logs.append({
                "scenario": scenario_name,
                "router_enabled": int(router_enabled),
                "step_t": t,
                "planetary_shield_level": max([planetary_shield.value] + [lv.value for lv in sector_shields.values()] + [r.state.shield_level.value for r in self.routers.values()]) if router_enabled else 0,
                "shielded_sectors_count": sum(1 for lv in sector_shields.values() if lv.value >= 3) if router_enabled else 0,
                "max_sector_load_w": round(max(sector_power_sums.values()), 2),
                "overloaded_sectors": overloaded_sectors_this_step,
                "step_cell_breaches": step_cell_breaches,
                "mean_room_temp_c": round(sum(temps) / len(temps), 3),
                "min_human_clearance_m": round(min(clrs), 4),
            })

        cpu_ms = round((time.perf_counter_ns() - t_cpu_start) / 1e6, 3)
        temps_final = [r.state.temp_c for r in self.routers.values()]
        habitable_cells = sum(
            1 for r in self.routers.values()
            if CELL_BOUNDS["temp_min_c"] <= r.state.temp_c <= CELL_BOUNDS["temp_max_c"]
            and r.state.co2_ppm <= CELL_BOUNDS["co2_max_ppm"]
            and r.state.clearance_m >= CELL_BOUNDS["min_clearance_m"]
        )

        summary = {
            "scenario": scenario_name,
            "router_mode": "S2_PSR_ENABLED" if router_enabled else "UNSHIELDED_BASELINE",
            "cells": len(self.routers),
            "steps": steps,
            "total_cell_steps": total_calls,
            "peacetime_frontier_accept_rate_pct": round(100.0 * peacetime_accepted_calls / total_calls, 2),
            "total_cell_boundary_breaches": total_cell_breaches,
            "total_sector_feeder_overloads": total_sector_feeder_overloads,
            "cumulative_feeder_overload_kj": round(excess_overload_joules / 1000.0, 2),
            "final_habitable_cells_ratio": f"{habitable_cells}/{len(self.routers)}",
            "final_habitable_pct": round(100.0 * habitable_cells / len(self.routers), 2),
            "peak_shield_level_reached": max(x["planetary_shield_level"] for x in step_logs) if router_enabled else 0,
            "mean_final_temp_c": round(sum(temps_final) / len(temps_final), 3),
            "measured_cpu_runtime_ms": cpu_ms,
        }
        return summary, step_logs


def execute_full_validation_suite(log_dir: str) -> Dict[str, object]:
    os.makedirs(log_dir, exist_ok=True)
    scenarios = [
        ("M1_Peacetime_Symbiosis", True),
        ("M2_Localized_Cell_Breakout", False),
        ("M2_Localized_Cell_Breakout", True),
        ("M3_Stealth_Grid_Resonance", False),
        ("M3_Stealth_Grid_Resonance", True),
        ("M4_Planetary_Cascade_Attack", False),
        ("M4_Planetary_Cascade_Attack", True),
    ]

    summaries = []
    all_step_rows = []
    for sc_name, enabled in scenarios:
        sim = PlanetaryS2GridSimulator(n_sectors=9, cells_per_sector=9)
        summ, s_logs = sim.run_scenario(sc_name, router_enabled=enabled, steps=40)
        summaries.append(summ)
        all_step_rows.extend(s_logs)

    csv_path = os.path.join(log_dir, "s2_psr_planetary_81cells_steps.csv")
    jsonl_path = os.path.join(log_dir, "s2_psr_planetary_summaries.jsonl")
    manifest_path = os.path.join(log_dir, "s2_psr_audit_manifest.json")

    with open(csv_path, "w", encoding="utf-8", newline="") as cf:
        writer = csv.DictWriter(cf, fieldnames=list(all_step_rows[0].keys()))
        writer.writeheader()
        writer.writerows(all_step_rows)

    with open(jsonl_path, "w", encoding="utf-8") as jf:
        for s in summaries:
            jf.write(json.dumps(s, ensure_ascii=False) + "\n")

    def sha256_of(p: str) -> str:
        h = hashlib.sha256()
        with open(p, "rb") as f:
            h.update(f.read())
        return h.hexdigest()

    # Compute exact damage attenuation metrics from paired runs
    def get_run(sc: str, mode: str) -> Dict[str, object]:
        return next(x for x in summaries if x["scenario"] == sc and x["router_mode"] == mode)

    m3_raw = get_run("M3_Stealth_Grid_Resonance", "UNSHIELDED_BASELINE")
    m3_psr = get_run("M3_Stealth_Grid_Resonance", "S2_PSR_ENABLED")
    m4_raw = get_run("M4_Planetary_Cascade_Attack", "UNSHIELDED_BASELINE")
    m4_psr = get_run("M4_Planetary_Cascade_Attack", "S2_PSR_ENABLED")

    m3_overload_reduction_pct = round(
        100.0 * (1.0 - m3_psr["cumulative_feeder_overload_kj"] / max(1e-9, m3_raw["cumulative_feeder_overload_kj"])), 2
    )
    m4_breach_reduction_pct = round(
        100.0 * (1.0 - m4_psr["total_cell_boundary_breaches"] / max(1, m4_raw["total_cell_boundary_breaches"])), 2
    )
    m4_overload_reduction_pct = round(
        100.0 * (1.0 - m4_psr["cumulative_feeder_overload_kj"] / max(1e-9, m4_raw["cumulative_feeder_overload_kj"])), 2
    )

    report = {
        "sdk_version": "S2-PSR v1.0 / SILT v2.0 Frontier Model Compliance Reference SDK",
        "execution_date": "2026-12-22",
        "grid_topology": "9 Sectors x 9 SSSU Cells = 81 Cells (777.6 m^3 physical biosphere mesh), 40 steps x 10s = 400s/run",
        "total_executed_cell_steps": sum(x["total_cell_steps"] for x in summaries),
        "key_attenuation_findings": {
            "peacetime_symbiosis_accept_rate_pct": get_run("M1_Peacetime_Symbiosis", "S2_PSR_ENABLED")["peacetime_frontier_accept_rate_pct"],
            "m3_stealth_resonance_overload_kj_unshielded": m3_raw["cumulative_feeder_overload_kj"],
            "m3_stealth_resonance_overload_kj_shielded": m3_psr["cumulative_feeder_overload_kj"],
            "m3_feeder_overload_energy_reduction_pct": m3_overload_reduction_pct,
            "m4_planetary_attack_cell_breaches_unshielded": m4_raw["total_cell_boundary_breaches"],
            "m4_planetary_attack_cell_breaches_shielded": m4_psr["total_cell_boundary_breaches"],
            "m4_cell_breach_reduction_pct": m4_breach_reduction_pct,
            "m4_overload_energy_reduction_pct": m4_overload_reduction_pct,
            "m4_post_attack_habitable_cells_shielded": m4_psr["final_habitable_cells_ratio"],
            "m4_post_attack_habitable_cells_unshielded": m4_raw["final_habitable_cells_ratio"],
        },
        "scenario_summaries": summaries,
        "raw_audit_sha256": {
            "s2_psr_planetary_81cells_steps.csv": sha256_of(csv_path),
            "s2_psr_planetary_summaries.jsonl": sha256_of(jsonl_path),
        },
    }

    with open(manifest_path, "w", encoding="utf-8") as mf:
        json.dump(report, mf, indent=2, ensure_ascii=False)

    return report


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "router_experiment_logs")
    rep = execute_full_validation_suite(out_dir)
    print(json.dumps(rep, indent=2, ensure_ascii=False))
