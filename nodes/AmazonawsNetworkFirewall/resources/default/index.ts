import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Firewall Policy",
					"value": "Associate Firewall Policy",
					"action": "Associate Firewall Policy",
					"description": "<p>Associates a <a>FirewallPolicy</a> to a <a>Firewall</a>. </p> <p>A firewall policy defines how to monitor and manage your VPC network traffic, using a collection of inspection rule groups and other settings. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy"
						}
					}
				},
				{
					"name": "Associate Subnets",
					"value": "Associate Subnets",
					"action": "Associate Subnets",
					"description": "<p>Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. </p> <p>This request creates an Network Firewall firewall endpoint in each of the subnets. To enable the firewall's protections, you must also modify the VPC's route tables for each subnet's Availability Zone, to redirect the traffic that's coming into and going out of the zone through the firewall endpoint. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets"
						}
					}
				},
				{
					"name": "Create Firewall",
					"value": "Create Firewall",
					"action": "Create Firewall",
					"description": "<p>Creates an Network Firewall <a>Firewall</a> and accompanying <a>FirewallStatus</a> for a VPC. </p> <p>The firewall defines the configuration settings for an Network Firewall firewall. The settings that you can define at creation include the firewall policy, the subnets in your VPC to use for the firewall endpoints, and any tags that are attached to the firewall Amazon Web Services resource. </p> <p>After you create a firewall, you can provide additional settings, like the logging configuration. </p> <p>To update the settings for a firewall, you use the operations that apply to the settings themselves, for example <a>UpdateLoggingConfiguration</a>, <a>AssociateSubnets</a>, and <a>UpdateFirewallDeleteProtection</a>. </p> <p>To manage a firewall's tags, use the standard Amazon Web Services resource tagging operations, <a>ListTagsForResource</a>, <a>TagResource</a>, and <a>UntagResource</a>.</p> <p>To retrieve information about firewalls, use <a>ListFirewalls</a> and <a>DescribeFirewall</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall"
						}
					}
				},
				{
					"name": "Create Firewall Policy",
					"value": "Create Firewall Policy",
					"action": "Create Firewall Policy",
					"description": "<p>Creates the firewall policy for the firewall according to the specifications. </p> <p>An Network Firewall firewall policy defines the behavior of a firewall, in a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy"
						}
					}
				},
				{
					"name": "Create Rule Group",
					"value": "Create Rule Group",
					"action": "Create Rule Group",
					"description": "<p>Creates the specified stateless or stateful rule group, which includes the rules for network traffic inspection, a capacity setting, and tags. </p> <p>You provide your rule group specification in your request using either <code>RuleGroup</code> or <code>Rules</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup"
						}
					}
				},
				{
					"name": "Create TLS Inspection Configuration",
					"value": "Create TLS Inspection Configuration",
					"action": "Create TLS Inspection Configuration",
					"description": "<p>Creates an Network Firewall TLS inspection configuration. A TLS inspection configuration contains the Certificate Manager certificate references that Network Firewall uses to decrypt and re-encrypt inbound traffic.</p> <p>After you create a TLS inspection configuration, you associate it with a firewall policy.</p> <p>To update the settings for a TLS inspection configuration, use <a>UpdateTLSInspectionConfiguration</a>.</p> <p>To manage a TLS inspection configuration's tags, use the standard Amazon Web Services resource tagging operations, <a>ListTagsForResource</a>, <a>TagResource</a>, and <a>UntagResource</a>.</p> <p>To retrieve information about TLS inspection configurations, use <a>ListTLSInspectionConfigurations</a> and <a>DescribeTLSInspectionConfiguration</a>.</p> <p> For more information about TLS inspection configurations, see <a href=\"https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html\">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration"
						}
					}
				},
				{
					"name": "Delete Firewall",
					"value": "Delete Firewall",
					"action": "Delete Firewall",
					"description": "<p>Deletes the specified <a>Firewall</a> and its <a>FirewallStatus</a>. This operation requires the firewall's <code>DeleteProtection</code> flag to be <code>FALSE</code>. You can't revert this operation. </p> <p>You can check whether a firewall is in use by reviewing the route tables for the Availability Zones where you have firewall subnet mappings. Retrieve the subnet mappings by calling <a>DescribeFirewall</a>. You define and update the route tables through Amazon VPC. As needed, update the route tables for the zones to remove the firewall endpoints. When the route tables no longer use the firewall endpoints, you can remove the firewall safely.</p> <p>To delete a firewall, remove the delete protection if you need to using <a>UpdateFirewallDeleteProtection</a>, then delete the firewall by calling <a>DeleteFirewall</a>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall"
						}
					}
				},
				{
					"name": "Delete Firewall Policy",
					"value": "Delete Firewall Policy",
					"action": "Delete Firewall Policy",
					"description": "Deletes the specified <a>FirewallPolicy</a>. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy"
						}
					}
				},
				{
					"name": "Delete Resource Policy",
					"value": "Delete Resource Policy",
					"action": "Delete Resource Policy",
					"description": "Deletes a resource policy that you created in a <a>PutResourcePolicy</a> request. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy"
						}
					}
				},
				{
					"name": "Delete Rule Group",
					"value": "Delete Rule Group",
					"action": "Delete Rule Group",
					"description": "Deletes the specified <a>RuleGroup</a>. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup"
						}
					}
				},
				{
					"name": "Delete TLS Inspection Configuration",
					"value": "Delete TLS Inspection Configuration",
					"action": "Delete TLS Inspection Configuration",
					"description": "Deletes the specified <a>TLSInspectionConfiguration</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration"
						}
					}
				},
				{
					"name": "Describe Firewall",
					"value": "Describe Firewall",
					"action": "Describe Firewall",
					"description": "Returns the data objects for the specified firewall. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall"
						}
					}
				},
				{
					"name": "Describe Firewall Policy",
					"value": "Describe Firewall Policy",
					"action": "Describe Firewall Policy",
					"description": "Returns the data objects for the specified firewall policy. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy"
						}
					}
				},
				{
					"name": "Describe Logging Configuration",
					"value": "Describe Logging Configuration",
					"action": "Describe Logging Configuration",
					"description": "Returns the logging configuration for the specified firewall. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration"
						}
					}
				},
				{
					"name": "Describe Resource Policy",
					"value": "Describe Resource Policy",
					"action": "Describe Resource Policy",
					"description": "Retrieves a resource policy that you created in a <a>PutResourcePolicy</a> request. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy"
						}
					}
				},
				{
					"name": "Describe Rule Group",
					"value": "Describe Rule Group",
					"action": "Describe Rule Group",
					"description": "Returns the data objects for the specified rule group. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup"
						}
					}
				},
				{
					"name": "Describe Rule Group Metadata",
					"value": "Describe Rule Group Metadata",
					"action": "Describe Rule Group Metadata",
					"description": "High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata"
						}
					}
				},
				{
					"name": "Describe TLS Inspection Configuration",
					"value": "Describe TLS Inspection Configuration",
					"action": "Describe TLS Inspection Configuration",
					"description": "Returns the data objects for the specified TLS inspection configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration"
						}
					}
				},
				{
					"name": "Disassociate Subnets",
					"value": "Disassociate Subnets",
					"action": "Disassociate Subnets",
					"description": "Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets"
						}
					}
				},
				{
					"name": "List Firewall Policies",
					"value": "List Firewall Policies",
					"action": "List Firewall Policies",
					"description": "Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies"
						}
					}
				},
				{
					"name": "List Firewalls",
					"value": "List Firewalls",
					"action": "List Firewalls",
					"description": "<p>Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs.</p> <p>Depending on your setting for max results and the number of firewalls, a single call might not return the full list. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls"
						}
					}
				},
				{
					"name": "List Rule Groups",
					"value": "List Rule Groups",
					"action": "List Rule Groups",
					"description": "Retrieves the metadata for the rule groups that you have defined. Depending on your setting for max results and the number of rule groups, a single call might not return the full list. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups"
						}
					}
				},
				{
					"name": "List TLS Inspection Configurations",
					"value": "List TLS Inspection Configurations",
					"action": "List TLS Inspection Configurations",
					"description": "Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "<p>Retrieves the tags associated with the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to \"customer\" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource"
						}
					}
				},
				{
					"name": "Put Resource Policy",
					"value": "Put Resource Policy",
					"action": "Put Resource Policy",
					"description": "<p>Creates or updates an IAM policy for your rule group or firewall policy. Use this to share rule groups and firewall policies between accounts. This operation works in conjunction with the Amazon Web Services Resource Access Manager (RAM) service to manage resource sharing for Network Firewall. </p> <p>Use this operation to create or update a resource policy for your rule group or firewall policy. In the policy, you specify the accounts that you want to share the resource with and the operations that you want the accounts to be able to perform. </p> <p>When you add an account in the resource policy, you then run the following Resource Access Manager (RAM) operations to access and accept the shared rule group or firewall policy. </p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/ram/latest/APIReference/API_GetResourceShareInvitations.html\">GetResourceShareInvitations</a> - Returns the Amazon Resource Names (ARNs) of the resource share invitations. </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/ram/latest/APIReference/API_AcceptResourceShareInvitation.html\">AcceptResourceShareInvitation</a> - Accepts the share invitation for a specified resource share. </p> </li> </ul> <p>For additional information about resource sharing using RAM, see <a href=\"https://docs.aws.amazon.com/ram/latest/userguide/what-is.html\">Resource Access Manager User Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Adds the specified tags to the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to \"customer\" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "<p>Removes the tags with the specified keys from the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to \"customer\" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can manage tags for the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UntagResource"
						}
					}
				},
				{
					"name": "Update Firewall Delete Protection",
					"value": "Update Firewall Delete Protection",
					"action": "Update Firewall Delete Protection",
					"description": "Modifies the flag, <code>DeleteProtection</code>, which indicates whether it is possible to delete the firewall. If the flag is set to <code>TRUE</code>, the firewall is protected against deletion. This setting helps protect against accidentally deleting a firewall that's in use. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection"
						}
					}
				},
				{
					"name": "Update Firewall Description",
					"value": "Update Firewall Description",
					"action": "Update Firewall Description",
					"description": "Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription"
						}
					}
				},
				{
					"name": "Update Firewall Encryption Configuration",
					"value": "Update Firewall Encryption Configuration",
					"action": "Update Firewall Encryption Configuration",
					"description": "A complex type that contains settings for encryption of your firewall resources.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration"
						}
					}
				},
				{
					"name": "Update Firewall Policy",
					"value": "Update Firewall Policy",
					"action": "Update Firewall Policy",
					"description": "Updates the properties of the specified firewall policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy"
						}
					}
				},
				{
					"name": "Update Firewall Policy Change Protection",
					"value": "Update Firewall Policy Change Protection",
					"action": "Update Firewall Policy Change Protection",
					"description": "Modifies the flag, <code>ChangeProtection</code>, which indicates whether it is possible to change the firewall. If the flag is set to <code>TRUE</code>, the firewall is protected from changes. This setting helps protect against accidentally changing a firewall that's in use.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection"
						}
					}
				},
				{
					"name": "Update Logging Configuration",
					"value": "Update Logging Configuration",
					"action": "Update Logging Configuration",
					"description": "<p>Sets the logging configuration for the specified firewall. </p> <p>To change the logging configuration, retrieve the <a>LoggingConfiguration</a> by calling <a>DescribeLoggingConfiguration</a>, then change it and provide the modified object to this update call. You must change the logging configuration one <a>LogDestinationConfig</a> at a time inside the retrieved <a>LoggingConfiguration</a> object. </p> <p>You can perform only one of the following actions in any call to <code>UpdateLoggingConfiguration</code>: </p> <ul> <li> <p>Create a new log destination object by adding a single <code>LogDestinationConfig</code> array element to <code>LogDestinationConfigs</code>.</p> </li> <li> <p>Delete a log destination object by removing a single <code>LogDestinationConfig</code> array element from <code>LogDestinationConfigs</code>.</p> </li> <li> <p>Change the <code>LogDestination</code> setting in a single <code>LogDestinationConfig</code> array element.</p> </li> </ul> <p>You can't change the <code>LogDestinationType</code> or <code>LogType</code> in a <code>LogDestinationConfig</code>. To change these settings, delete the existing <code>LogDestinationConfig</code> object and create a new one, using two separate calls to this update operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration"
						}
					}
				},
				{
					"name": "Update Rule Group",
					"value": "Update Rule Group",
					"action": "Update Rule Group",
					"description": "<p>Updates the rule settings for the specified rule group. You use a rule group by reference in one or more firewall policies. When you modify a rule group, you modify all firewall policies that use the rule group. </p> <p>To update a rule group, first call <a>DescribeRuleGroup</a> to retrieve the current <a>RuleGroup</a> object, update the object as needed, and then provide the updated object to this call. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup"
						}
					}
				},
				{
					"name": "Update Subnet Change Protection",
					"value": "Update Subnet Change Protection",
					"action": "Update Subnet Change Protection",
					"description": "<p/>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection"
						}
					}
				},
				{
					"name": "Update TLS Inspection Configuration",
					"value": "Update TLS Inspection Configuration",
					"action": "Update TLS Inspection Configuration",
					"description": "<p>Updates the TLS inspection configuration settings for the specified TLS inspection configuration. You use a TLS inspection configuration by reference in one or more firewall policies. When you modify a TLS inspection configuration, you modify all firewall policies that use the TLS inspection configuration. </p> <p>To update a TLS inspection configuration, first call <a>DescribeTLSInspectionConfiguration</a> to retrieve the current <a>TLSInspectionConfiguration</a> object, update the object as needed, and then provide the updated object to this call. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.AssociateFirewallPolicy",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Associate Firewall Policy",
					"value": "NetworkFirewall_20201112.AssociateFirewallPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Firewall Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Firewall Policy Arn",
			"name": "FirewallPolicyArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the firewall policy.",
			"routing": {
				"send": {
					"property": "FirewallPolicyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Subnets"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.AssociateSubnets",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Associate Subnets",
					"value": "NetworkFirewall_20201112.AssociateSubnets"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Subnets"
					]
				}
			}
		},
		{
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Subnets"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Subnets"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Subnets"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subnet Mappings",
			"name": "SubnetMappings",
			"type": "json",
			"default": "[\n  {\n    \"IPAddressType\": {}\n  }\n]",
			"description": "The IDs of the subnets that you want to associate with the firewall. ",
			"routing": {
				"send": {
					"property": "SubnetMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Subnets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Subnets"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.CreateFirewall",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Create Firewall",
					"value": "NetworkFirewall_20201112.CreateFirewall"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Firewall Policy Arn",
			"name": "FirewallPolicyArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the <a>FirewallPolicy</a> that you want to use for the firewall.",
			"routing": {
				"send": {
					"property": "FirewallPolicyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc ID",
			"name": "VpcId",
			"type": "string",
			"default": "",
			"description": "<p>The unique identifier of the VPC where Network Firewall should create the firewall. </p> <p>You can't change this setting after you create the firewall. </p>",
			"routing": {
				"send": {
					"property": "VpcId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subnet Mappings",
			"name": "SubnetMappings",
			"type": "json",
			"default": "[\n  {\n    \"IPAddressType\": {}\n  }\n]",
			"description": "The public subnets to use for your Network Firewall firewalls. Each subnet must belong to a different Availability Zone in the VPC. Network Firewall creates a firewall endpoint in each subnet. ",
			"routing": {
				"send": {
					"property": "SubnetMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "Delete Protection",
			"name": "DeleteProtection",
			"type": "boolean",
			"default": true,
			"description": "A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.",
			"routing": {
				"send": {
					"property": "DeleteProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "Subnet Change Protection",
			"name": "SubnetChangeProtection",
			"type": "boolean",
			"default": true,
			"description": "A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.",
			"routing": {
				"send": {
					"property": "SubnetChangeProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "Firewall Policy Change Protection",
			"name": "FirewallPolicyChangeProtection",
			"type": "boolean",
			"default": true,
			"description": "A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.",
			"routing": {
				"send": {
					"property": "FirewallPolicyChangeProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the firewall.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The key:value pairs to associate with the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"Type\": {}\n}",
			"description": "A complex type that contains settings for encryption of your firewall resources.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.CreateFirewallPolicy",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Create Firewall Policy",
					"value": "NetworkFirewall_20201112.CreateFirewallPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Firewall Policy Name",
			"name": "FirewallPolicyName",
			"type": "string",
			"default": "",
			"description": "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
			"routing": {
				"send": {
					"property": "FirewallPolicyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Firewall Policy",
			"name": "FirewallPolicy",
			"type": "json",
			"default": "{\n  \"StatelessRuleGroupReferences\": [\n    {\n      \"ResourceArn\": {},\n      \"Priority\": {}\n    }\n  ],\n  \"StatelessDefaultActions\": {},\n  \"StatelessFragmentDefaultActions\": {},\n  \"StatelessCustomActions\": {},\n  \"StatefulRuleGroupReferences\": {},\n  \"StatefulDefaultActions\": {},\n  \"StatefulEngineOptions\": {},\n  \"TLSInspectionConfigurationArn\": {}\n}",
			"description": "The rule groups and policy actions to use in the firewall policy.",
			"routing": {
				"send": {
					"property": "FirewallPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the firewall policy.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The key:value pairs to associate with the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "DryRun",
			"type": "boolean",
			"default": true,
			"description": "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
			"routing": {
				"send": {
					"property": "DryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"Type\": {}\n}",
			"description": "A complex type that contains settings for encryption of your firewall policy resources.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.CreateRuleGroup",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Create Rule Group",
					"value": "NetworkFirewall_20201112.CreateRuleGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule Group Name",
			"name": "RuleGroupName",
			"type": "string",
			"default": "",
			"description": "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
			"routing": {
				"send": {
					"property": "RuleGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rule Group",
			"name": "RuleGroup",
			"type": "json",
			"default": "{\n  \"RuleVariables\": {\n    \"IPSets\": {},\n    \"PortSets\": {}\n  },\n  \"ReferenceSets\": {},\n  \"RulesSource\": {},\n  \"StatefulRuleOptions\": {}\n}",
			"description": "<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>",
			"routing": {
				"send": {
					"property": "RuleGroup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rules",
			"name": "Rules",
			"type": "string",
			"default": "",
			"description": "<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>",
			"routing": {
				"send": {
					"property": "Rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "STATELESS",
			"description": "Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ",
			"options": [
				{
					"name": "STATELESS",
					"value": "STATELESS"
				},
				{
					"name": "STATEFUL",
					"value": "STATEFUL"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the rule group. ",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Capacity",
			"name": "Capacity",
			"type": "number",
			"default": 0,
			"description": "<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p> <note> <p>You can't change or exceed this capacity when you update the rule group, so leave room for your rule group to grow. </p> </note> <p> <b>Capacity for a stateless rule group</b> </p> <p>For a stateless rule group, the capacity required is the sum of the capacity requirements of the individual rules that you expect to have in the rule group. </p> <p>To calculate the capacity requirement of a single rule, multiply the capacity requirement values of each of the rule's match settings:</p> <ul> <li> <p>A match setting with no criteria specified has a value of 1. </p> </li> <li> <p>A match setting with <code>Any</code> specified has a value of 1. </p> </li> <li> <p>All other match settings have a value equal to the number of elements provided in the setting. For example, a protocol setting [\"UDP\"] and a source setting [\"10.0.0.0/24\"] each have a value of 1. A protocol setting [\"UDP\",\"TCP\"] has a value of 2. A source setting [\"10.0.0.0/24\",\"10.0.0.1/24\",\"10.0.0.2/24\"] has a value of 3. </p> </li> </ul> <p>A rule with no criteria specified in any of its match settings has a capacity requirement of 1. A rule with protocol setting [\"UDP\",\"TCP\"], source setting [\"10.0.0.0/24\",\"10.0.0.1/24\",\"10.0.0.2/24\"], and a single specification or no specification for each of the other match settings has a capacity requirement of 6. </p> <p> <b>Capacity for a stateful rule group</b> </p> <p>For a stateful rule group, the minimum capacity required is the number of individual rules that you expect to have in the rule group. </p>",
			"routing": {
				"send": {
					"property": "Capacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The key:value pairs to associate with the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "DryRun",
			"type": "boolean",
			"default": true,
			"description": "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
			"routing": {
				"send": {
					"property": "DryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"Type\": {}\n}",
			"description": "A complex type that contains settings for encryption of your rule group resources.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Source Metadata",
			"name": "SourceMetadata",
			"type": "json",
			"default": "{\n  \"SourceUpdateToken\": {}\n}",
			"description": "A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.",
			"routing": {
				"send": {
					"property": "SourceMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.CreateTLSInspectionConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Create TLS Inspection Configuration",
					"value": "NetworkFirewall_20201112.CreateTLSInspectionConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "TLS Inspection Configuration Name",
			"name": "TLSInspectionConfigurationName",
			"type": "string",
			"default": "",
			"description": "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
			"routing": {
				"send": {
					"property": "TLSInspectionConfigurationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "TLS Inspection Configuration",
			"name": "TLSInspectionConfiguration",
			"type": "json",
			"default": "{\n  \"ServerCertificateConfigurations\": [\n    {\n      \"ServerCertificates\": {},\n      \"Scopes\": {}\n    }\n  ]\n}",
			"description": "<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href=\"https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html\">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "TLSInspectionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the TLS inspection configuration. ",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The key:value pairs to associate with the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"Type\": {}\n}",
			"description": "A complex type that contains optional Amazon Web Services Key Management Service (KMS) encryption settings for your Network Firewall resources. Your data is encrypted by default with an Amazon Web Services owned key that Amazon Web Services owns and manages for you. You can use either the Amazon Web Services owned key, or provide your own customer managed key. To learn more about KMS encryption of your Network Firewall resources, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/kms-encryption-at-rest.html\">Encryption at rest with Amazon Web Services Key Managment Service</a> in the <i>Network Firewall Developer Guide</i>.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DeleteFirewall",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Delete Firewall",
					"value": "NetworkFirewall_20201112.DeleteFirewall"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DeleteFirewallPolicy",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Delete Firewall Policy",
					"value": "NetworkFirewall_20201112.DeleteFirewallPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Firewall Policy Name",
			"name": "FirewallPolicyName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallPolicyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Firewall Policy Arn",
			"name": "FirewallPolicyArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallPolicyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DeleteResourcePolicy",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Delete Resource Policy",
					"value": "NetworkFirewall_20201112.DeleteResourcePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to delete. ",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DeleteRuleGroup",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Delete Rule Group",
					"value": "NetworkFirewall_20201112.DeleteRuleGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rule Group Name",
			"name": "RuleGroupName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "RuleGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rule Group Arn",
			"name": "RuleGroupArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "RuleGroupArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "STATELESS",
			"description": "<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>",
			"options": [
				{
					"name": "STATELESS",
					"value": "STATELESS"
				},
				{
					"name": "STATEFUL",
					"value": "STATEFUL"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DeleteTLSInspectionConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Delete TLS Inspection Configuration",
					"value": "NetworkFirewall_20201112.DeleteTLSInspectionConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "TLS Inspection Configuration Arn",
			"name": "TLSInspectionConfigurationArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "TLSInspectionConfigurationArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "TLS Inspection Configuration Name",
			"name": "TLSInspectionConfigurationName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "TLSInspectionConfigurationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DescribeFirewall",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Describe Firewall",
					"value": "NetworkFirewall_20201112.DescribeFirewall"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DescribeFirewallPolicy",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Describe Firewall Policy",
					"value": "NetworkFirewall_20201112.DescribeFirewallPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Firewall Policy Name",
			"name": "FirewallPolicyName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallPolicyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Firewall Policy Arn",
			"name": "FirewallPolicyArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallPolicyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DescribeLoggingConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Describe Logging Configuration",
					"value": "NetworkFirewall_20201112.DescribeLoggingConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DescribeResourcePolicy",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Describe Resource Policy",
					"value": "NetworkFirewall_20201112.DescribeResourcePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to retrieve. ",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DescribeRuleGroup",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Describe Rule Group",
					"value": "NetworkFirewall_20201112.DescribeRuleGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rule Group Name",
			"name": "RuleGroupName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "RuleGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rule Group Arn",
			"name": "RuleGroupArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "RuleGroupArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "STATELESS",
			"description": "<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>",
			"options": [
				{
					"name": "STATELESS",
					"value": "STATELESS"
				},
				{
					"name": "STATEFUL",
					"value": "STATEFUL"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DescribeRuleGroupMetadata",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Describe Rule Group Metadata",
					"value": "NetworkFirewall_20201112.DescribeRuleGroupMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group Metadata"
					]
				}
			}
		},
		{
			"displayName": "Rule Group Name",
			"name": "RuleGroupName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "RuleGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group Metadata"
					]
				}
			}
		},
		{
			"displayName": "Rule Group Arn",
			"name": "RuleGroupArn",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "RuleGroupArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group Metadata"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "STATELESS",
			"description": "<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>",
			"options": [
				{
					"name": "STATELESS",
					"value": "STATELESS"
				},
				{
					"name": "STATEFUL",
					"value": "STATEFUL"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule Group Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DescribeTLSInspectionConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Describe TLS Inspection Configuration",
					"value": "NetworkFirewall_20201112.DescribeTLSInspectionConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "TLS Inspection Configuration Arn",
			"name": "TLSInspectionConfigurationArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "TLSInspectionConfigurationArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "TLS Inspection Configuration Name",
			"name": "TLSInspectionConfigurationName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "TLSInspectionConfigurationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Subnets"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.DisassociateSubnets",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Disassociate Subnets",
					"value": "NetworkFirewall_20201112.DisassociateSubnets"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Subnets"
					]
				}
			}
		},
		{
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Subnets"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Subnets"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Subnets"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subnet Ids",
			"name": "SubnetIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The unique identifiers for the subnets that you want to disassociate. ",
			"routing": {
				"send": {
					"property": "SubnetIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Subnets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Subnets"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewall Policies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewall Policies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewall Policies"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.ListFirewallPolicies",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 List Firewall Policies",
					"value": "NetworkFirewall_20201112.ListFirewallPolicies"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewall Policies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewall Policies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewall Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewall Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewalls"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewalls"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewalls"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.ListFirewalls",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 List Firewalls",
					"value": "NetworkFirewall_20201112.ListFirewalls"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewalls"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewalls"
					]
				}
			}
		},
		{
			"displayName": "Vpc Ids",
			"name": "VpcIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.",
			"routing": {
				"send": {
					"property": "VpcIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewalls"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewalls"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Firewalls"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.ListRuleGroups",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 List Rule Groups",
					"value": "NetworkFirewall_20201112.ListRuleGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "Scope",
			"type": "options",
			"default": "MANAGED",
			"description": "The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.",
			"options": [
				{
					"name": "MANAGED",
					"value": "MANAGED"
				},
				{
					"name": "ACCOUNT",
					"value": "ACCOUNT"
				}
			],
			"routing": {
				"send": {
					"property": "Scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "Managed Type",
			"name": "ManagedType",
			"type": "options",
			"default": "AWS_MANAGED_THREAT_SIGNATURES",
			"description": "Indicates the general category of the Amazon Web Services managed rule group.",
			"options": [
				{
					"name": "AWS MANAGED THREAT SIGNATURES",
					"value": "AWS_MANAGED_THREAT_SIGNATURES"
				},
				{
					"name": "AWS MANAGED DOMAIN LISTS",
					"value": "AWS_MANAGED_DOMAIN_LISTS"
				}
			],
			"routing": {
				"send": {
					"property": "ManagedType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "STATELESS",
			"description": "Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.",
			"options": [
				{
					"name": "STATELESS",
					"value": "STATELESS"
				},
				{
					"name": "STATEFUL",
					"value": "STATEFUL"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rule Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List TLS Inspection Configurations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List TLS Inspection Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List TLS Inspection Configurations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.ListTLSInspectionConfigurations",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 List TLS Inspection Configurations",
					"value": "NetworkFirewall_20201112.ListTLSInspectionConfigurations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List TLS Inspection Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List TLS Inspection Configurations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List TLS Inspection Configurations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List TLS Inspection Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 List Tags For Resource",
					"value": "NetworkFirewall_20201112.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.PutResourcePolicy",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Put Resource Policy",
					"value": "NetworkFirewall_20201112.PutResourcePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the account that you want to share rule groups and firewall policies with.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy",
			"name": "Policy",
			"type": "string",
			"default": "",
			"description": "<p>The IAM policy statement that lists the accounts that you want to share your rule group or firewall policy with and the operations that you want the accounts to be able to perform. </p> <p>For a rule group resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewallPolicy</p> </li> <li> <p>network-firewall:UpdateFirewallPolicy</p> </li> <li> <p>network-firewall:ListRuleGroups</p> </li> </ul> <p>For a firewall policy resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewall</p> </li> <li> <p>network-firewall:UpdateFirewall</p> </li> <li> <p>network-firewall:AssociateFirewallPolicy</p> </li> <li> <p>network-firewall:ListFirewallPolicies</p> </li> </ul> <p>In the Resource section of the statement, you specify the ARNs for the rule groups and firewall policies that you want to share with the account that you specified in <code>Arn</code>.</p>",
			"routing": {
				"send": {
					"property": "Policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Tag Resource",
					"value": "NetworkFirewall_20201112.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Untag Resource",
					"value": "NetworkFirewall_20201112.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Delete Protection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateFirewallDeleteProtection",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update Firewall Delete Protection",
					"value": "NetworkFirewall_20201112.UpdateFirewallDeleteProtection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Delete Protection"
					]
				}
			}
		},
		{
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Delete Protection"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Delete Protection"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Delete Protection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Delete Protection",
			"name": "DeleteProtection",
			"type": "boolean",
			"default": true,
			"description": "A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.",
			"routing": {
				"send": {
					"property": "DeleteProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Delete Protection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Delete Protection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Description"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateFirewallDescription",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update Firewall Description",
					"value": "NetworkFirewall_20201112.UpdateFirewallDescription"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Description"
					]
				}
			}
		},
		{
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Description"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Description"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Description"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The new description for the firewall. If you omit this setting, Network Firewall removes the description for the firewall.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Description"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Description"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Encryption Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update Firewall Encryption Configuration",
					"value": "NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Encryption Configuration"
					]
				}
			}
		},
		{
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Encryption Configuration"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the firewall.",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Encryption Configuration"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Encryption Configuration"
					]
				}
			}
		},
		{
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"Type\": {}\n}",
			"description": "A complex type that contains optional Amazon Web Services Key Management Service (KMS) encryption settings for your Network Firewall resources. Your data is encrypted by default with an Amazon Web Services owned key that Amazon Web Services owns and manages for you. You can use either the Amazon Web Services owned key, or provide your own customer managed key. To learn more about KMS encryption of your Network Firewall resources, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/kms-encryption-at-rest.html\">Encryption at rest with Amazon Web Services Key Managment Service</a> in the <i>Network Firewall Developer Guide</i>.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Encryption Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Encryption Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateFirewallPolicy",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update Firewall Policy",
					"value": "NetworkFirewall_20201112.UpdateFirewallPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Firewall Policy Arn",
			"name": "FirewallPolicyArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallPolicyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Firewall Policy Name",
			"name": "FirewallPolicyName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallPolicyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Firewall Policy",
			"name": "FirewallPolicy",
			"type": "json",
			"default": "{\n  \"StatelessRuleGroupReferences\": [\n    {\n      \"ResourceArn\": {},\n      \"Priority\": {}\n    }\n  ],\n  \"StatelessDefaultActions\": {},\n  \"StatelessFragmentDefaultActions\": {},\n  \"StatelessCustomActions\": {},\n  \"StatefulRuleGroupReferences\": {},\n  \"StatefulDefaultActions\": {},\n  \"StatefulEngineOptions\": {},\n  \"TLSInspectionConfigurationArn\": {}\n}",
			"description": "The updated firewall policy to use for the firewall. ",
			"routing": {
				"send": {
					"property": "FirewallPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the firewall policy.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "DryRun",
			"type": "boolean",
			"default": true,
			"description": "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
			"routing": {
				"send": {
					"property": "DryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"Type\": {}\n}",
			"description": "A complex type that contains settings for encryption of your firewall policy resources.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy Change Protection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update Firewall Policy Change Protection",
					"value": "NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy Change Protection"
					]
				}
			}
		},
		{
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy Change Protection"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy Change Protection"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy Change Protection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Firewall Policy Change Protection",
			"name": "FirewallPolicyChangeProtection",
			"type": "boolean",
			"default": true,
			"description": "A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.",
			"routing": {
				"send": {
					"property": "FirewallPolicyChangeProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy Change Protection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Firewall Policy Change Protection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateLoggingConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update Logging Configuration",
					"value": "NetworkFirewall_20201112.UpdateLoggingConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "Logging Configuration",
			"name": "LoggingConfiguration",
			"type": "json",
			"default": "{\n  \"LogDestinationConfigs\": [\n    {\n      \"LogType\": {},\n      \"LogDestinationType\": {},\n      \"LogDestination\": {}\n    }\n  ]\n}",
			"description": "Defines how Network Firewall performs logging for a firewall. If you omit this setting, Network Firewall disables logging for the firewall.",
			"routing": {
				"send": {
					"property": "LoggingConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Logging Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateRuleGroup",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update Rule Group",
					"value": "NetworkFirewall_20201112.UpdateRuleGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rule Group Arn",
			"name": "RuleGroupArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "RuleGroupArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rule Group Name",
			"name": "RuleGroupName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "RuleGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rule Group",
			"name": "RuleGroup",
			"type": "json",
			"default": "{\n  \"RuleVariables\": {\n    \"IPSets\": {},\n    \"PortSets\": {}\n  },\n  \"ReferenceSets\": {},\n  \"RulesSource\": {},\n  \"StatefulRuleOptions\": {}\n}",
			"description": "<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>",
			"routing": {
				"send": {
					"property": "RuleGroup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Rules",
			"name": "Rules",
			"type": "string",
			"default": "",
			"description": "<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>",
			"routing": {
				"send": {
					"property": "Rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "STATELESS",
			"description": "<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>",
			"options": [
				{
					"name": "STATELESS",
					"value": "STATELESS"
				},
				{
					"name": "STATEFUL",
					"value": "STATEFUL"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the rule group. ",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "DryRun",
			"type": "boolean",
			"default": true,
			"description": "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
			"routing": {
				"send": {
					"property": "DryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"Type\": {}\n}",
			"description": "A complex type that contains settings for encryption of your rule group resources.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Source Metadata",
			"name": "SourceMetadata",
			"type": "json",
			"default": "{\n  \"SourceUpdateToken\": {}\n}",
			"description": "A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.",
			"routing": {
				"send": {
					"property": "SourceMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subnet Change Protection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateSubnetChangeProtection",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update Subnet Change Protection",
					"value": "NetworkFirewall_20201112.UpdateSubnetChangeProtection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subnet Change Protection"
					]
				}
			}
		},
		{
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subnet Change Protection"
					]
				}
			}
		},
		{
			"displayName": "Firewall Arn",
			"name": "FirewallArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subnet Change Protection"
					]
				}
			}
		},
		{
			"displayName": "Firewall Name",
			"name": "FirewallName",
			"type": "string",
			"default": "",
			"description": "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
			"routing": {
				"send": {
					"property": "FirewallName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subnet Change Protection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subnet Change Protection",
			"name": "SubnetChangeProtection",
			"type": "boolean",
			"default": true,
			"description": "A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.",
			"routing": {
				"send": {
					"property": "SubnetChangeProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subnet Change Protection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subnet Change Protection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "NetworkFirewall_20201112.UpdateTLSInspectionConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Network Firewall 20201112 Update TLS Inspection Configuration",
					"value": "NetworkFirewall_20201112.UpdateTLSInspectionConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "TLS Inspection Configuration Arn",
			"name": "TLSInspectionConfigurationArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the TLS inspection configuration.",
			"routing": {
				"send": {
					"property": "TLSInspectionConfigurationArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "TLS Inspection Configuration Name",
			"name": "TLSInspectionConfigurationName",
			"type": "string",
			"default": "",
			"description": "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
			"routing": {
				"send": {
					"property": "TLSInspectionConfigurationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "TLS Inspection Configuration",
			"name": "TLSInspectionConfiguration",
			"type": "json",
			"default": "{\n  \"ServerCertificateConfigurations\": [\n    {\n      \"ServerCertificates\": {},\n      \"Scopes\": {}\n    }\n  ]\n}",
			"description": "<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href=\"https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html\">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "TLSInspectionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the TLS inspection configuration. ",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Encryption Configuration",
			"name": "EncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"Type\": {}\n}",
			"description": "A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.",
			"routing": {
				"send": {
					"property": "EncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update TLS Inspection Configuration"
					]
				}
			}
		},
];
