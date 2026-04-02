-- Section 3 - Q3: Top 5 Campaigns by ROAS for Each Client (PostgreSQL)
-- Requirements: PostgreSQL, Windows OS logic for last 30 days

WITH CampaignROAS AS (
    SELECT 
        id,
        name,
        client_id,
        roas, -- or calculated: CASE WHEN spend > 0 THEN revenue / spend ELSE 0 END
        created_at,
        -- DENSE_RANK or ROW_NUMBER to rank campaigns within each client partition
        ROW_NUMBER() OVER (
            PARTITION BY client_id 
            ORDER BY roas DESC
        ) as rank
    FROM campaigns
    WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
)
SELECT 
    client_id,
    id as campaign_id,
    name as campaign_name,
    roas,
    rank
FROM CampaignROAS
WHERE rank <= 5
ORDER BY client_id, rank;
