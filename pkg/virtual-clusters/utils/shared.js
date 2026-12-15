import { isValidIP } from '@shell/utils/validators/cidr';
import formRulesGenerator from '@shell/utils/validators/formRules';

export const MODES = {
  SHARED:  'shared',
  VIRTUAL: 'virtual',
  HCP:     'hcp'
};

// a cluster without an expose type is only reachable on its ClusterIP, from inside the host cluster
export function isApiServerExposed(expose) {
  return !!(expose?.ingress || expose?.loadBalancer || expose?.nodePort);
}


export function ingressHostSans(sans) {
  return (sans || []).filter((san) => san && !isValidIP(san));
}

// only whether the rule fails is used, so the messages are not translated
const { wildcardHostname } = formRulesGenerator((key) => key, {});

// the Ingress API only accepts lowercase DNS names, optionally with a '*.' wildcard first label
// wildcardHostname allows uppercase, so that is checked separately
export function isValidIngressHost(host) {
  return host === host.toLowerCase() && !wildcardHostname(host);
}

// ingress and priority class sync are the shared mode options the sync section exposes
// the rest of spec.sync does not depend on the mode, so it keeps its value
export function resetModeSpecificSync(sync) {
  const { ingresses, priorityClasses, ...rest } = sync || {};

  return rest;
}
