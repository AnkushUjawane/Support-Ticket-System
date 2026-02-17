import os
import json
from openai import OpenAI

CLASSIFICATION_PROMPT = """You are a support ticket classifier. Analyze the following ticket description and suggest:
1. A category: billing, technical, account, or general
2. A priority level: low, medium, high, or critical

Consider:
- Billing issues: payments, invoices, refunds, pricing
- Technical issues: bugs, errors, performance, integrations
- Account issues: login, password, profile, permissions
- General: questions, feedback, other requests

Priority guidelines:
- Critical: system down, data loss, security breach
- High: major functionality broken, blocking work
- Medium: important but has workaround
- Low: minor issues, questions, feature requests

Ticket description: {description}

Respond ONLY with valid JSON in this exact format:
{{"suggested_category": "category_name", "suggested_priority": "priority_level"}}"""

def classify_ticket(description):
    api_key = os.environ.get('LLM_API_KEY', '')
    
    if not api_key:
        return {'suggested_category': 'general', 'suggested_priority': 'medium'}
    
    try:
        client = OpenAI(api_key=api_key)
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful assistant that classifies support tickets."},
                {"role": "user", "content": CLASSIFICATION_PROMPT.format(description=description)}
            ],
            temperature=0.3,
            max_tokens=100
        )
        
        result = response.choices[0].message.content.strip()
        parsed = json.loads(result)
        
        valid_categories = ['billing', 'technical', 'account', 'general']
        valid_priorities = ['low', 'medium', 'high', 'critical']
        
        category = parsed.get('suggested_category', 'general')
        priority = parsed.get('suggested_priority', 'medium')
        
        if category not in valid_categories:
            category = 'general'
        if priority not in valid_priorities:
            priority = 'medium'
        
        return {'suggested_category': category, 'suggested_priority': priority}
    
    except Exception as e:
        return {'suggested_category': 'general', 'suggested_priority': 'medium'}
