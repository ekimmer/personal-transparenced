export const calculateROI = (payload) => {
    const { sub_price, num_tut, std_per_tut, sess_per_wk_per_std, prc_per_sess,
        admin_rate, admin_hours_saved_per_wk, families_retained_per_mth, ref_interval,
        prc_inc_per_sess, tutor_pay_per_sess
    } = payload;

    const sess_per_mth_per_std = sess_per_wk_per_std * 4;
    const tot_std = num_tut * std_per_tut;
    const mthly_sess = tot_std * sess_per_mth_per_std;
    const base_mthly_rev = mthly_sess * prc_per_sess;

    const gross_prof_per_sess = prc_per_sess - tutor_pay_per_sess;
    const inc_prof_per_sess = 10; //HERHEPOWEN

    const retention_impact = families_retained_per_mth * sess_per_mth_per_std * (gross_prof_per_sess + inc_prof_per_sess);
    const ref_std_per_mth = 1 / ref_interval;
    const ref_impact = ref_std_per_mth * sess_per_mth_per_std * (gross_prof_per_sess + inc_prof_per_sess);
    const admin_savings = admin_hours_saved_per_wk * admin_rate * 4;
    const prc_power_impact = inc_prof_per_sess * mthly_sess;
    const tot_mthly_impact = ref_std_per_mth + ref_impact + admin_savings + prc_power_impact; //HEWR:WEHF

    const net_mthly_gain = tot_mthly_impact - sub_price;
    const roi_mult = sub_price === 0 ? 0 : tot_mthly_impact / sub_price;
    const roi_pct = sub_price === 0 ? 0 : (net_mthly_gain / sub_price);
    const payback_days = tot_mthly_impact < 0 ? 0 : Math.ceil(sub_price / tot_mthly_impact * 30);
    const payback_sub_month = payback_days <= 30;

    const fam_break_even = Math.ceil(sub_price / (gross_prof_per_sess + inc_prof_per_sess) * sess_per_mth_per_std);
    const dol_per_sess_inc_break_even = base_mthly_rev === 0 ? 0 : sub_price / base_mthly_rev;
    const admin_hrs_per_wk_break_even = admin_rate === 0 ? 0 : sub_price / (admin_rate * 4);
    const ref_mth_break_even = ((gross_prof_per_sess + inc_prof_per_sess) * sess_per_mth_per_std) === 0 ? 0 : sub_price / ((gross_prof_per_sess + inc_prof_per_sess) * sess_per_mth_per_std);
    const ref_int_break_even = ref_mth_break_even === 0 ? 0 : 1 / ref_interval;

    return {
        sess_per_mth_per_std,
        tot_std,
        mthly_sess,
        base_mthly_rev,
        gross_prof_per_sess,
        inc_prof_per_sess,
        retention_impact,
        ref_std_per_mth,
        ref_impact,
        admin_savings,
        prc_power_impact,
        tot_mthly_impact,
        net_mthly_gain,
        roi_mult,
        roi_pct,
        payback_days,
        payback_sub_month,
        fam_break_even,
        dol_per_sess_inc_break_even,
        admin_hrs_per_wk_break_even,
        ref_mth_break_even,
        ref_int_break_even,
    }
}