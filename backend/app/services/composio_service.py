import os 

def get_composio_client():
    from composio import Composio
    api_key = os.getenv("COMPOSIO_API_KEY")
    if not api_key:
        raise ValueError("COMPOSIO_API_KEY is missing in .env")
    return Composio(api_key=api_key)

def create_github_issue(title, body):
    composio = get_composio_client()
    tool=composio.tools.get("github.create_issue")
    repo = os.getenv("GITHUB_TARGET_REPO", "Twinkall24/netra-voice")
    return tool.run(repo=repo, title=title, body=body)

def send_slack_message(text):
    composio = get_composio_client()
    tool = composio.tools.get("slack.chat_postMessage")
    channel = os.getenv("SLACK_CHANNEL", "#devops-alerts")
    return tool.run(channel=channel, text=text)

def create_jira_ticket(summary, description):
    composio = get_composio_client()
    tool = composio.tools.get("jira.create_issue")
    project = os.getenv("JIRA_PROJECT_KEY", "DEV")
    return tool.run(project=project, summary=summary, description=description, issuetype="Task")

def trigger_aws_ec2_restart():
    composio = get_composio_client()
    tool = composio.tools.get("aws.ec2_reboot_instances")
    instance = os.getenv("AWS_INSTANCE_ID", "i-1234567890abcdef0")
    return tool.run(InstanceIds=[instance])

def trigger_github_workflow(workflow_name="deploy.yml"):
    composio = get_composio_client()
    tool = composio.tools.get("github.create_workflow_dispatch_event")
    repo = os.getenv("GITHUB_TARGET_REPO", "Twinkall24/netra-voice")
    owner, repo_name = repo.split("/")
    return tool.run(owner=owner, repo=repo_name, workflow_id=workflow_name, ref="main")