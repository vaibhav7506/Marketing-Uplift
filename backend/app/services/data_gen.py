import pandas as pd
import numpy as np

def generate_marketing_data(n_samples=2000):
    """
    Creates a dataset where 'Revenue' is influenced by:
    1. Ad Exposure (The thing we want to measure)
    2. User Loyalty (A confounder: loyal people buy anyway)
    3. Seasonality (A confounder: holidays increase sales for everyone)
    """
    np.random.seed(42)
    
    # Confounders
    loyalty = np.random.normal(5, 2, n_samples)  # Score from 1-10
    is_holiday = np.random.choice([0, 1], n_samples, p=[0.8, 0.2])
    
    # Treatment: Probability of seeing an ad increases with loyalty 
    # (Targeted ads - this creates bias that Causal AI must fix!)
    ad_threshold = loyalty + np.random.normal(0, 1, n_samples)
    ad_exposure = np.where(ad_threshold > 6, 1, 0)
    
    # Outcome: Revenue
    # The 'True' effect of the ad is 15 units.
    # Loyalty and Holidays also add revenue.
    base_revenue = 10 
    revenue = (base_revenue + 
               (15 * ad_exposure) + 
               (3 * loyalty) + 
               (20 * is_holiday) + 
               np.random.normal(0, 2, n_samples))
    
    return pd.DataFrame({
        'loyalty_score': loyalty,
        'is_holiday': is_holiday,
        'ad_exposure': ad_exposure,
        'revenue': revenue
    })