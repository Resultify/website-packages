(function(require$$0, react) {
  "use strict";
  var _a;
  var jsxDevRuntime = { exports: {} };
  var reactJsxDevRuntime_development = {};
  var hasRequiredReactJsxDevRuntime_development;
  function requireReactJsxDevRuntime_development() {
    if (hasRequiredReactJsxDevRuntime_development) return reactJsxDevRuntime_development;
    hasRequiredReactJsxDevRuntime_development = 1;
    /**
     * @license React
     * react-jsx-dev-runtime.development.js
     *
     * Copyright (c) Facebook, Inc. and its affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */
    {
      (function() {
        var React2 = require$$0;
        var REACT_ELEMENT_TYPE = Symbol.for("react.element");
        var REACT_PORTAL_TYPE = Symbol.for("react.portal");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
        var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        var REACT_PROVIDER_TYPE = Symbol.for("react.provider");
        var REACT_CONTEXT_TYPE = Symbol.for("react.context");
        var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
        var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
        var REACT_MEMO_TYPE = Symbol.for("react.memo");
        var REACT_LAZY_TYPE = Symbol.for("react.lazy");
        var REACT_OFFSCREEN_TYPE = Symbol.for("react.offscreen");
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        var FAUX_ITERATOR_SYMBOL = "@@iterator";
        function getIteratorFn(maybeIterable) {
          if (maybeIterable === null || typeof maybeIterable !== "object") {
            return null;
          }
          var maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
          if (typeof maybeIterator === "function") {
            return maybeIterator;
          }
          return null;
        }
        var ReactSharedInternals = React2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        function error(format) {
          {
            {
              for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = arguments[_key2];
              }
              printWarning("error", format, args);
            }
          }
        }
        function printWarning(level, format, args) {
          {
            var ReactDebugCurrentFrame2 = ReactSharedInternals.ReactDebugCurrentFrame;
            var stack = ReactDebugCurrentFrame2.getStackAddendum();
            if (stack !== "") {
              format += "%s";
              args = args.concat([stack]);
            }
            var argsWithFormat = args.map(function(item) {
              return String(item);
            });
            argsWithFormat.unshift("Warning: " + format);
            Function.prototype.apply.call(console[level], console, argsWithFormat);
          }
        }
        var enableScopeAPI = false;
        var enableCacheElement = false;
        var enableTransitionTracing = false;
        var enableLegacyHidden = false;
        var enableDebugTracing = false;
        var REACT_MODULE_REFERENCE;
        {
          REACT_MODULE_REFERENCE = Symbol.for("react.module.reference");
        }
        function isValidElementType(type) {
          if (typeof type === "string" || typeof type === "function") {
            return true;
          }
          if (type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || enableDebugTracing || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || enableLegacyHidden || type === REACT_OFFSCREEN_TYPE || enableScopeAPI || enableCacheElement || enableTransitionTracing) {
            return true;
          }
          if (typeof type === "object" && type !== null) {
            if (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || // This needs to include all possible module reference object
            // types supported by any Flight configuration anywhere since
            // we don't know which Flight build this will end up being used
            // with.
            type.$$typeof === REACT_MODULE_REFERENCE || type.getModuleId !== void 0) {
              return true;
            }
          }
          return false;
        }
        function getWrappedName(outerType, innerType, wrapperName) {
          var displayName = outerType.displayName;
          if (displayName) {
            return displayName;
          }
          var functionName = innerType.displayName || innerType.name || "";
          return functionName !== "" ? wrapperName + "(" + functionName + ")" : wrapperName;
        }
        function getContextName(type) {
          return type.displayName || "Context";
        }
        function getComponentNameFromType(type) {
          if (type == null) {
            return null;
          }
          {
            if (typeof type.tag === "number") {
              error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
            }
          }
          if (typeof type === "function") {
            return type.displayName || type.name || null;
          }
          if (typeof type === "string") {
            return type;
          }
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_CONTEXT_TYPE:
                var context = type;
                return getContextName(context) + ".Consumer";
              case REACT_PROVIDER_TYPE:
                var provider = type;
                return getContextName(provider._context) + ".Provider";
              case REACT_FORWARD_REF_TYPE:
                return getWrappedName(type, type.render, "ForwardRef");
              case REACT_MEMO_TYPE:
                var outerName = type.displayName || null;
                if (outerName !== null) {
                  return outerName;
                }
                return getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return getComponentNameFromType(init(payload));
                } catch (x) {
                  return null;
                }
              }
            }
          }
          return null;
        }
        var assign = Object.assign;
        var disabledDepth = 0;
        var prevLog;
        var prevInfo;
        var prevWarn;
        var prevError;
        var prevGroup;
        var prevGroupCollapsed;
        var prevGroupEnd;
        function disabledLog() {
        }
        disabledLog.__reactDisabledLog = true;
        function disableLogs() {
          {
            if (disabledDepth === 0) {
              prevLog = console.log;
              prevInfo = console.info;
              prevWarn = console.warn;
              prevError = console.error;
              prevGroup = console.group;
              prevGroupCollapsed = console.groupCollapsed;
              prevGroupEnd = console.groupEnd;
              var props = {
                configurable: true,
                enumerable: true,
                value: disabledLog,
                writable: true
              };
              Object.defineProperties(console, {
                info: props,
                log: props,
                warn: props,
                error: props,
                group: props,
                groupCollapsed: props,
                groupEnd: props
              });
            }
            disabledDepth++;
          }
        }
        function reenableLogs() {
          {
            disabledDepth--;
            if (disabledDepth === 0) {
              var props = {
                configurable: true,
                enumerable: true,
                writable: true
              };
              Object.defineProperties(console, {
                log: assign({}, props, {
                  value: prevLog
                }),
                info: assign({}, props, {
                  value: prevInfo
                }),
                warn: assign({}, props, {
                  value: prevWarn
                }),
                error: assign({}, props, {
                  value: prevError
                }),
                group: assign({}, props, {
                  value: prevGroup
                }),
                groupCollapsed: assign({}, props, {
                  value: prevGroupCollapsed
                }),
                groupEnd: assign({}, props, {
                  value: prevGroupEnd
                })
              });
            }
            if (disabledDepth < 0) {
              error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
            }
          }
        }
        var ReactCurrentDispatcher = ReactSharedInternals.ReactCurrentDispatcher;
        var prefix;
        function describeBuiltInComponentFrame(name, source, ownerFn) {
          {
            if (prefix === void 0) {
              try {
                throw Error();
              } catch (x) {
                var match = x.stack.trim().match(/\n( *(at )?)/);
                prefix = match && match[1] || "";
              }
            }
            return "\n" + prefix + name;
          }
        }
        var reentry = false;
        var componentFrameCache;
        {
          var PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
          componentFrameCache = new PossiblyWeakMap();
        }
        function describeNativeComponentFrame(fn, construct) {
          if (!fn || reentry) {
            return "";
          }
          {
            var frame = componentFrameCache.get(fn);
            if (frame !== void 0) {
              return frame;
            }
          }
          var control;
          reentry = true;
          var previousPrepareStackTrace = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          var previousDispatcher;
          {
            previousDispatcher = ReactCurrentDispatcher.current;
            ReactCurrentDispatcher.current = null;
            disableLogs();
          }
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if (typeof Reflect === "object" && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x) {
                  control = x;
                }
                fn.call(Fake.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                control = x;
              }
              fn();
            }
          } catch (sample) {
            if (sample && control && typeof sample.stack === "string") {
              var sampleLines = sample.stack.split("\n");
              var controlLines = control.stack.split("\n");
              var s = sampleLines.length - 1;
              var c = controlLines.length - 1;
              while (s >= 1 && c >= 0 && sampleLines[s] !== controlLines[c]) {
                c--;
              }
              for (; s >= 1 && c >= 0; s--, c--) {
                if (sampleLines[s] !== controlLines[c]) {
                  if (s !== 1 || c !== 1) {
                    do {
                      s--;
                      c--;
                      if (c < 0 || sampleLines[s] !== controlLines[c]) {
                        var _frame = "\n" + sampleLines[s].replace(" at new ", " at ");
                        if (fn.displayName && _frame.includes("<anonymous>")) {
                          _frame = _frame.replace("<anonymous>", fn.displayName);
                        }
                        {
                          if (typeof fn === "function") {
                            componentFrameCache.set(fn, _frame);
                          }
                        }
                        return _frame;
                      }
                    } while (s >= 1 && c >= 0);
                  }
                  break;
                }
              }
            }
          } finally {
            reentry = false;
            {
              ReactCurrentDispatcher.current = previousDispatcher;
              reenableLogs();
            }
            Error.prepareStackTrace = previousPrepareStackTrace;
          }
          var name = fn ? fn.displayName || fn.name : "";
          var syntheticFrame = name ? describeBuiltInComponentFrame(name) : "";
          {
            if (typeof fn === "function") {
              componentFrameCache.set(fn, syntheticFrame);
            }
          }
          return syntheticFrame;
        }
        function describeFunctionComponentFrame(fn, source, ownerFn) {
          {
            return describeNativeComponentFrame(fn, false);
          }
        }
        function shouldConstruct(Component) {
          var prototype = Component.prototype;
          return !!(prototype && prototype.isReactComponent);
        }
        function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
          if (type == null) {
            return "";
          }
          if (typeof type === "function") {
            {
              return describeNativeComponentFrame(type, shouldConstruct(type));
            }
          }
          if (typeof type === "string") {
            return describeBuiltInComponentFrame(type);
          }
          switch (type) {
            case REACT_SUSPENSE_TYPE:
              return describeBuiltInComponentFrame("Suspense");
            case REACT_SUSPENSE_LIST_TYPE:
              return describeBuiltInComponentFrame("SuspenseList");
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_FORWARD_REF_TYPE:
                return describeFunctionComponentFrame(type.render);
              case REACT_MEMO_TYPE:
                return describeUnknownElementTypeFrameInDEV(type.type, source, ownerFn);
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return describeUnknownElementTypeFrameInDEV(init(payload), source, ownerFn);
                } catch (x) {
                }
              }
            }
          }
          return "";
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var loggedTypeFailures = {};
        var ReactDebugCurrentFrame = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame.setExtraStackFrame(null);
            }
          }
        }
        function checkPropTypes(typeSpecs, values, location, componentName, element) {
          {
            var has = Function.call.bind(hasOwnProperty);
            for (var typeSpecName in typeSpecs) {
              if (has(typeSpecs, typeSpecName)) {
                var error$1 = void 0;
                try {
                  if (typeof typeSpecs[typeSpecName] !== "function") {
                    var err = Error((componentName || "React class") + ": " + location + " type `" + typeSpecName + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof typeSpecs[typeSpecName] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                    err.name = "Invariant Violation";
                    throw err;
                  }
                  error$1 = typeSpecs[typeSpecName](values, typeSpecName, componentName, location, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
                } catch (ex) {
                  error$1 = ex;
                }
                if (error$1 && !(error$1 instanceof Error)) {
                  setCurrentlyValidatingElement(element);
                  error("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", componentName || "React class", location, typeSpecName, typeof error$1);
                  setCurrentlyValidatingElement(null);
                }
                if (error$1 instanceof Error && !(error$1.message in loggedTypeFailures)) {
                  loggedTypeFailures[error$1.message] = true;
                  setCurrentlyValidatingElement(element);
                  error("Failed %s type: %s", location, error$1.message);
                  setCurrentlyValidatingElement(null);
                }
              }
            }
          }
        }
        var isArrayImpl = Array.isArray;
        function isArray(a) {
          return isArrayImpl(a);
        }
        function typeName(value) {
          {
            var hasToStringTag = typeof Symbol === "function" && Symbol.toStringTag;
            var type = hasToStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            return type;
          }
        }
        function willCoercionThrow(value) {
          {
            try {
              testStringCoercion(value);
              return false;
            } catch (e) {
              return true;
            }
          }
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          {
            if (willCoercionThrow(value)) {
              error("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", typeName(value));
              return testStringCoercion(value);
            }
          }
        }
        var ReactCurrentOwner = ReactSharedInternals.ReactCurrentOwner;
        var RESERVED_PROPS = {
          key: true,
          ref: true,
          __self: true,
          __source: true
        };
        var specialPropKeyWarningShown;
        var specialPropRefWarningShown;
        var didWarnAboutStringRefs;
        {
          didWarnAboutStringRefs = {};
        }
        function hasValidRef(config2) {
          {
            if (hasOwnProperty.call(config2, "ref")) {
              var getter = Object.getOwnPropertyDescriptor(config2, "ref").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config2.ref !== void 0;
        }
        function hasValidKey(config2) {
          {
            if (hasOwnProperty.call(config2, "key")) {
              var getter = Object.getOwnPropertyDescriptor(config2, "key").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config2.key !== void 0;
        }
        function warnIfStringRefCannotBeAutoConverted(config2, self2) {
          {
            if (typeof config2.ref === "string" && ReactCurrentOwner.current && self2 && ReactCurrentOwner.current.stateNode !== self2) {
              var componentName = getComponentNameFromType(ReactCurrentOwner.current.type);
              if (!didWarnAboutStringRefs[componentName]) {
                error('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', getComponentNameFromType(ReactCurrentOwner.current.type), config2.ref);
                didWarnAboutStringRefs[componentName] = true;
              }
            }
          }
        }
        function defineKeyPropWarningGetter(props, displayName) {
          {
            var warnAboutAccessingKey = function() {
              if (!specialPropKeyWarningShown) {
                specialPropKeyWarningShown = true;
                error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            };
            warnAboutAccessingKey.isReactWarning = true;
            Object.defineProperty(props, "key", {
              get: warnAboutAccessingKey,
              configurable: true
            });
          }
        }
        function defineRefPropWarningGetter(props, displayName) {
          {
            var warnAboutAccessingRef = function() {
              if (!specialPropRefWarningShown) {
                specialPropRefWarningShown = true;
                error("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            };
            warnAboutAccessingRef.isReactWarning = true;
            Object.defineProperty(props, "ref", {
              get: warnAboutAccessingRef,
              configurable: true
            });
          }
        }
        var ReactElement = function(type, key, ref, self2, source, owner, props) {
          var element = {
            // This tag allows us to uniquely identify this as a React Element
            $$typeof: REACT_ELEMENT_TYPE,
            // Built-in properties that belong on the element
            type,
            key,
            ref,
            props,
            // Record the component responsible for creating this element.
            _owner: owner
          };
          {
            element._store = {};
            Object.defineProperty(element._store, "validated", {
              configurable: false,
              enumerable: false,
              writable: true,
              value: false
            });
            Object.defineProperty(element, "_self", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: self2
            });
            Object.defineProperty(element, "_source", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: source
            });
            if (Object.freeze) {
              Object.freeze(element.props);
              Object.freeze(element);
            }
          }
          return element;
        };
        function jsxDEV(type, config2, maybeKey, source, self2) {
          {
            var propName;
            var props = {};
            var key = null;
            var ref = null;
            if (maybeKey !== void 0) {
              {
                checkKeyStringCoercion(maybeKey);
              }
              key = "" + maybeKey;
            }
            if (hasValidKey(config2)) {
              {
                checkKeyStringCoercion(config2.key);
              }
              key = "" + config2.key;
            }
            if (hasValidRef(config2)) {
              ref = config2.ref;
              warnIfStringRefCannotBeAutoConverted(config2, self2);
            }
            for (propName in config2) {
              if (hasOwnProperty.call(config2, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                props[propName] = config2[propName];
              }
            }
            if (type && type.defaultProps) {
              var defaultProps = type.defaultProps;
              for (propName in defaultProps) {
                if (props[propName] === void 0) {
                  props[propName] = defaultProps[propName];
                }
              }
            }
            if (key || ref) {
              var displayName = typeof type === "function" ? type.displayName || type.name || "Unknown" : type;
              if (key) {
                defineKeyPropWarningGetter(props, displayName);
              }
              if (ref) {
                defineRefPropWarningGetter(props, displayName);
              }
            }
            return ReactElement(type, key, ref, self2, source, ReactCurrentOwner.current, props);
          }
        }
        var ReactCurrentOwner$1 = ReactSharedInternals.ReactCurrentOwner;
        var ReactDebugCurrentFrame$1 = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement$1(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame$1.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame$1.setExtraStackFrame(null);
            }
          }
        }
        var propTypesMisspellWarningShown;
        {
          propTypesMisspellWarningShown = false;
        }
        function isValidElement(object) {
          {
            return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
          }
        }
        function getDeclarationErrorAddendum() {
          {
            if (ReactCurrentOwner$1.current) {
              var name = getComponentNameFromType(ReactCurrentOwner$1.current.type);
              if (name) {
                return "\n\nCheck the render method of `" + name + "`.";
              }
            }
            return "";
          }
        }
        function getSourceInfoErrorAddendum(source) {
          {
            if (source !== void 0) {
              var fileName = source.fileName.replace(/^.*[\\\/]/, "");
              var lineNumber = source.lineNumber;
              return "\n\nCheck your code at " + fileName + ":" + lineNumber + ".";
            }
            return "";
          }
        }
        var ownerHasKeyUseWarning = {};
        function getCurrentComponentErrorInfo(parentType) {
          {
            var info = getDeclarationErrorAddendum();
            if (!info) {
              var parentName = typeof parentType === "string" ? parentType : parentType.displayName || parentType.name;
              if (parentName) {
                info = "\n\nCheck the top-level render call using <" + parentName + ">.";
              }
            }
            return info;
          }
        }
        function validateExplicitKey(element, parentType) {
          {
            if (!element._store || element._store.validated || element.key != null) {
              return;
            }
            element._store.validated = true;
            var currentComponentErrorInfo = getCurrentComponentErrorInfo(parentType);
            if (ownerHasKeyUseWarning[currentComponentErrorInfo]) {
              return;
            }
            ownerHasKeyUseWarning[currentComponentErrorInfo] = true;
            var childOwner = "";
            if (element && element._owner && element._owner !== ReactCurrentOwner$1.current) {
              childOwner = " It was passed a child from " + getComponentNameFromType(element._owner.type) + ".";
            }
            setCurrentlyValidatingElement$1(element);
            error('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', currentComponentErrorInfo, childOwner);
            setCurrentlyValidatingElement$1(null);
          }
        }
        function validateChildKeys(node, parentType) {
          {
            if (typeof node !== "object") {
              return;
            }
            if (isArray(node)) {
              for (var i = 0; i < node.length; i++) {
                var child = node[i];
                if (isValidElement(child)) {
                  validateExplicitKey(child, parentType);
                }
              }
            } else if (isValidElement(node)) {
              if (node._store) {
                node._store.validated = true;
              }
            } else if (node) {
              var iteratorFn = getIteratorFn(node);
              if (typeof iteratorFn === "function") {
                if (iteratorFn !== node.entries) {
                  var iterator = iteratorFn.call(node);
                  var step;
                  while (!(step = iterator.next()).done) {
                    if (isValidElement(step.value)) {
                      validateExplicitKey(step.value, parentType);
                    }
                  }
                }
              }
            }
          }
        }
        function validatePropTypes(element) {
          {
            var type = element.type;
            if (type === null || type === void 0 || typeof type === "string") {
              return;
            }
            var propTypes;
            if (typeof type === "function") {
              propTypes = type.propTypes;
            } else if (typeof type === "object" && (type.$$typeof === REACT_FORWARD_REF_TYPE || // Note: Memo only checks outer props here.
            // Inner props are checked in the reconciler.
            type.$$typeof === REACT_MEMO_TYPE)) {
              propTypes = type.propTypes;
            } else {
              return;
            }
            if (propTypes) {
              var name = getComponentNameFromType(type);
              checkPropTypes(propTypes, element.props, "prop", name, element);
            } else if (type.PropTypes !== void 0 && !propTypesMisspellWarningShown) {
              propTypesMisspellWarningShown = true;
              var _name = getComponentNameFromType(type);
              error("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", _name || "Unknown");
            }
            if (typeof type.getDefaultProps === "function" && !type.getDefaultProps.isReactClassApproved) {
              error("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
            }
          }
        }
        function validateFragmentProps(fragment) {
          {
            var keys = Object.keys(fragment.props);
            for (var i = 0; i < keys.length; i++) {
              var key = keys[i];
              if (key !== "children" && key !== "key") {
                setCurrentlyValidatingElement$1(fragment);
                error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", key);
                setCurrentlyValidatingElement$1(null);
                break;
              }
            }
            if (fragment.ref !== null) {
              setCurrentlyValidatingElement$1(fragment);
              error("Invalid attribute `ref` supplied to `React.Fragment`.");
              setCurrentlyValidatingElement$1(null);
            }
          }
        }
        var didWarnAboutKeySpread = {};
        function jsxWithValidation(type, props, key, isStaticChildren, source, self2) {
          {
            var validType = isValidElementType(type);
            if (!validType) {
              var info = "";
              if (type === void 0 || typeof type === "object" && type !== null && Object.keys(type).length === 0) {
                info += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";
              }
              var sourceInfo = getSourceInfoErrorAddendum(source);
              if (sourceInfo) {
                info += sourceInfo;
              } else {
                info += getDeclarationErrorAddendum();
              }
              var typeString;
              if (type === null) {
                typeString = "null";
              } else if (isArray(type)) {
                typeString = "array";
              } else if (type !== void 0 && type.$$typeof === REACT_ELEMENT_TYPE) {
                typeString = "<" + (getComponentNameFromType(type.type) || "Unknown") + " />";
                info = " Did you accidentally export a JSX literal instead of a component?";
              } else {
                typeString = typeof type;
              }
              error("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", typeString, info);
            }
            var element = jsxDEV(type, props, key, source, self2);
            if (element == null) {
              return element;
            }
            if (validType) {
              var children = props.children;
              if (children !== void 0) {
                if (isStaticChildren) {
                  if (isArray(children)) {
                    for (var i = 0; i < children.length; i++) {
                      validateChildKeys(children[i], type);
                    }
                    if (Object.freeze) {
                      Object.freeze(children);
                    }
                  } else {
                    error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
                  }
                } else {
                  validateChildKeys(children, type);
                }
              }
            }
            {
              if (hasOwnProperty.call(props, "key")) {
                var componentName = getComponentNameFromType(type);
                var keys = Object.keys(props).filter(function(k) {
                  return k !== "key";
                });
                var beforeExample = keys.length > 0 ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
                if (!didWarnAboutKeySpread[componentName + beforeExample]) {
                  var afterExample = keys.length > 0 ? "{" + keys.join(": ..., ") + ": ...}" : "{}";
                  error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', beforeExample, componentName, afterExample, componentName);
                  didWarnAboutKeySpread[componentName + beforeExample] = true;
                }
              }
            }
            if (type === REACT_FRAGMENT_TYPE) {
              validateFragmentProps(element);
            } else {
              validatePropTypes(element);
            }
            return element;
          }
        }
        var jsxDEV$1 = jsxWithValidation;
        reactJsxDevRuntime_development.Fragment = REACT_FRAGMENT_TYPE;
        reactJsxDevRuntime_development.jsxDEV = jsxDEV$1;
      })();
    }
    return reactJsxDevRuntime_development;
  }
  var hasRequiredJsxDevRuntime;
  function requireJsxDevRuntime() {
    if (hasRequiredJsxDevRuntime) return jsxDevRuntime.exports;
    hasRequiredJsxDevRuntime = 1;
    {
      jsxDevRuntime.exports = requireReactJsxDevRuntime_development();
    }
    return jsxDevRuntime.exports;
  }
  var jsxDevRuntimeExports = requireJsxDevRuntime();
  const isExtensionWorkerScope = (globalScope) => typeof globalScope === "object" && globalScope !== null && "__HUBSPOT_EXTENSION_WORKER__" in globalScope && globalScope.__HUBSPOT_EXTENSION_WORKER__ === true;
  const notInExtensionWorker = (name) => () => {
    throw new Error(`"${name}" is only available when running inside a HubSpot UI extension. To render extensions in tests, use the testing utilities from "@hubspot/ui-extensions/testing".`);
  };
  const fakeWorkerGlobals = {
    logger: {
      debug: (data) => {
        console.log(data);
      },
      info: (data) => {
        console.info(data);
      },
      warn: (data) => {
        console.warn(data);
      },
      error: (data) => {
        console.error(data);
      }
    },
    extend_V2: () => {
    },
    hsWorkerAPI: {
      useExtensionContext: notInExtensionWorker("useExtensionContext"),
      useExtensionActions: notInExtensionWorker("useExtensionActions"),
      useExtensionApi: notInExtensionWorker("useExtensionApi"),
      useAppPageLocation: notInExtensionWorker("useAppPageLocation"),
      fetchCrmSearch: notInExtensionWorker("fetchCrmSearch"),
      fetchCrmProperties: notInExtensionWorker("fetchCrmProperties"),
      fetchAssociations: notInExtensionWorker("fetchAssociations"),
      fetchHubSpotApi: notInExtensionWorker("fetchHubSpotApi"),
      formatCrmProperties: notInExtensionWorker("formatCrmProperties"),
      fetchRecordAggregation: notInExtensionWorker("fetchRecordAggregation"),
      fetchRecordProperties: notInExtensionWorker("fetchRecordProperties"),
      fetchRecordPropertiesCurrent: notInExtensionWorker("fetchRecordPropertiesCurrent"),
      fetchRecordAssociations: notInExtensionWorker("fetchRecordAssociations"),
      fetchRecordAssociationsCurrent: notInExtensionWorker("fetchRecordAssociationsCurrent"),
      fetchRecordSearch: notInExtensionWorker("fetchRecordSearch"),
      fetchSelectionByQuery: notInExtensionWorker("fetchSelectionByQuery"),
      fetchSelectionByIds: notInExtensionWorker("fetchSelectionByIds")
    }
  };
  const getWorkerGlobals = () => {
    return typeof self !== "undefined" && isExtensionWorkerScope(self) ? self : fakeWorkerGlobals;
  };
  const extend_V2 = getWorkerGlobals().extend_V2;
  function serverless(name, options) {
    return self.serverless(name, options);
  }
  function fetch(url, options) {
    return self.hsFetch(url, options);
  }
  const hubspot = {
    extend: extend_V2,
    serverless,
    fetch
  };
  const ReactRenderMocksContext = require$$0.createContext(null);
  const createMockAwareHook = (hookName, originalHookFunction) => {
    const useWrapper = (...args) => {
      const mocksContext = useMocksContext();
      if (!mocksContext) {
        return originalHookFunction(...args);
      }
      const { mocks } = mocksContext;
      const mockHook = mocks[hookName];
      if (!mockHook) {
        throw new Error(`Illegal State: Mock for hook ${hookName} not found.`);
      }
      return mockHook(...args);
    };
    return useWrapper;
  };
  function useMocksContext() {
    return require$$0.useContext(ReactRenderMocksContext);
  }
  ReactRenderMocksContext.Provider;
  function useStableValue(value) {
    const stableRef = require$$0.useRef({
      key: JSON.stringify(value),
      value
    });
    const key = JSON.stringify(value);
    if (key !== stableRef.current.key) {
      stableRef.current = { key, value };
    }
    return stableRef.current.value;
  }
  var ServerlessExecutionStatus;
  (function(ServerlessExecutionStatus2) {
    ServerlessExecutionStatus2["Success"] = "SUCCESS";
    ServerlessExecutionStatus2["Error"] = "ERROR";
  })(ServerlessExecutionStatus || (ServerlessExecutionStatus = {}));
  var jsxRuntime = { exports: {} };
  var reactJsxRuntime_development = {};
  var hasRequiredReactJsxRuntime_development;
  function requireReactJsxRuntime_development() {
    if (hasRequiredReactJsxRuntime_development) return reactJsxRuntime_development;
    hasRequiredReactJsxRuntime_development = 1;
    /**
     * @license React
     * react-jsx-runtime.development.js
     *
     * Copyright (c) Facebook, Inc. and its affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */
    {
      (function() {
        var React2 = require$$0;
        var REACT_ELEMENT_TYPE = Symbol.for("react.element");
        var REACT_PORTAL_TYPE = Symbol.for("react.portal");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
        var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        var REACT_PROVIDER_TYPE = Symbol.for("react.provider");
        var REACT_CONTEXT_TYPE = Symbol.for("react.context");
        var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
        var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
        var REACT_MEMO_TYPE = Symbol.for("react.memo");
        var REACT_LAZY_TYPE = Symbol.for("react.lazy");
        var REACT_OFFSCREEN_TYPE = Symbol.for("react.offscreen");
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        var FAUX_ITERATOR_SYMBOL = "@@iterator";
        function getIteratorFn(maybeIterable) {
          if (maybeIterable === null || typeof maybeIterable !== "object") {
            return null;
          }
          var maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
          if (typeof maybeIterator === "function") {
            return maybeIterator;
          }
          return null;
        }
        var ReactSharedInternals = React2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        function error(format) {
          {
            {
              for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = arguments[_key2];
              }
              printWarning("error", format, args);
            }
          }
        }
        function printWarning(level, format, args) {
          {
            var ReactDebugCurrentFrame2 = ReactSharedInternals.ReactDebugCurrentFrame;
            var stack = ReactDebugCurrentFrame2.getStackAddendum();
            if (stack !== "") {
              format += "%s";
              args = args.concat([stack]);
            }
            var argsWithFormat = args.map(function(item) {
              return String(item);
            });
            argsWithFormat.unshift("Warning: " + format);
            Function.prototype.apply.call(console[level], console, argsWithFormat);
          }
        }
        var enableScopeAPI = false;
        var enableCacheElement = false;
        var enableTransitionTracing = false;
        var enableLegacyHidden = false;
        var enableDebugTracing = false;
        var REACT_MODULE_REFERENCE;
        {
          REACT_MODULE_REFERENCE = Symbol.for("react.module.reference");
        }
        function isValidElementType(type) {
          if (typeof type === "string" || typeof type === "function") {
            return true;
          }
          if (type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || enableDebugTracing || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || enableLegacyHidden || type === REACT_OFFSCREEN_TYPE || enableScopeAPI || enableCacheElement || enableTransitionTracing) {
            return true;
          }
          if (typeof type === "object" && type !== null) {
            if (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || // This needs to include all possible module reference object
            // types supported by any Flight configuration anywhere since
            // we don't know which Flight build this will end up being used
            // with.
            type.$$typeof === REACT_MODULE_REFERENCE || type.getModuleId !== void 0) {
              return true;
            }
          }
          return false;
        }
        function getWrappedName(outerType, innerType, wrapperName) {
          var displayName = outerType.displayName;
          if (displayName) {
            return displayName;
          }
          var functionName = innerType.displayName || innerType.name || "";
          return functionName !== "" ? wrapperName + "(" + functionName + ")" : wrapperName;
        }
        function getContextName(type) {
          return type.displayName || "Context";
        }
        function getComponentNameFromType(type) {
          if (type == null) {
            return null;
          }
          {
            if (typeof type.tag === "number") {
              error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
            }
          }
          if (typeof type === "function") {
            return type.displayName || type.name || null;
          }
          if (typeof type === "string") {
            return type;
          }
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_CONTEXT_TYPE:
                var context = type;
                return getContextName(context) + ".Consumer";
              case REACT_PROVIDER_TYPE:
                var provider = type;
                return getContextName(provider._context) + ".Provider";
              case REACT_FORWARD_REF_TYPE:
                return getWrappedName(type, type.render, "ForwardRef");
              case REACT_MEMO_TYPE:
                var outerName = type.displayName || null;
                if (outerName !== null) {
                  return outerName;
                }
                return getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return getComponentNameFromType(init(payload));
                } catch (x) {
                  return null;
                }
              }
            }
          }
          return null;
        }
        var assign = Object.assign;
        var disabledDepth = 0;
        var prevLog;
        var prevInfo;
        var prevWarn;
        var prevError;
        var prevGroup;
        var prevGroupCollapsed;
        var prevGroupEnd;
        function disabledLog() {
        }
        disabledLog.__reactDisabledLog = true;
        function disableLogs() {
          {
            if (disabledDepth === 0) {
              prevLog = console.log;
              prevInfo = console.info;
              prevWarn = console.warn;
              prevError = console.error;
              prevGroup = console.group;
              prevGroupCollapsed = console.groupCollapsed;
              prevGroupEnd = console.groupEnd;
              var props = {
                configurable: true,
                enumerable: true,
                value: disabledLog,
                writable: true
              };
              Object.defineProperties(console, {
                info: props,
                log: props,
                warn: props,
                error: props,
                group: props,
                groupCollapsed: props,
                groupEnd: props
              });
            }
            disabledDepth++;
          }
        }
        function reenableLogs() {
          {
            disabledDepth--;
            if (disabledDepth === 0) {
              var props = {
                configurable: true,
                enumerable: true,
                writable: true
              };
              Object.defineProperties(console, {
                log: assign({}, props, {
                  value: prevLog
                }),
                info: assign({}, props, {
                  value: prevInfo
                }),
                warn: assign({}, props, {
                  value: prevWarn
                }),
                error: assign({}, props, {
                  value: prevError
                }),
                group: assign({}, props, {
                  value: prevGroup
                }),
                groupCollapsed: assign({}, props, {
                  value: prevGroupCollapsed
                }),
                groupEnd: assign({}, props, {
                  value: prevGroupEnd
                })
              });
            }
            if (disabledDepth < 0) {
              error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
            }
          }
        }
        var ReactCurrentDispatcher = ReactSharedInternals.ReactCurrentDispatcher;
        var prefix;
        function describeBuiltInComponentFrame(name, source, ownerFn) {
          {
            if (prefix === void 0) {
              try {
                throw Error();
              } catch (x) {
                var match = x.stack.trim().match(/\n( *(at )?)/);
                prefix = match && match[1] || "";
              }
            }
            return "\n" + prefix + name;
          }
        }
        var reentry = false;
        var componentFrameCache;
        {
          var PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
          componentFrameCache = new PossiblyWeakMap();
        }
        function describeNativeComponentFrame(fn, construct) {
          if (!fn || reentry) {
            return "";
          }
          {
            var frame = componentFrameCache.get(fn);
            if (frame !== void 0) {
              return frame;
            }
          }
          var control;
          reentry = true;
          var previousPrepareStackTrace = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          var previousDispatcher;
          {
            previousDispatcher = ReactCurrentDispatcher.current;
            ReactCurrentDispatcher.current = null;
            disableLogs();
          }
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if (typeof Reflect === "object" && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x) {
                  control = x;
                }
                fn.call(Fake.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                control = x;
              }
              fn();
            }
          } catch (sample) {
            if (sample && control && typeof sample.stack === "string") {
              var sampleLines = sample.stack.split("\n");
              var controlLines = control.stack.split("\n");
              var s = sampleLines.length - 1;
              var c = controlLines.length - 1;
              while (s >= 1 && c >= 0 && sampleLines[s] !== controlLines[c]) {
                c--;
              }
              for (; s >= 1 && c >= 0; s--, c--) {
                if (sampleLines[s] !== controlLines[c]) {
                  if (s !== 1 || c !== 1) {
                    do {
                      s--;
                      c--;
                      if (c < 0 || sampleLines[s] !== controlLines[c]) {
                        var _frame = "\n" + sampleLines[s].replace(" at new ", " at ");
                        if (fn.displayName && _frame.includes("<anonymous>")) {
                          _frame = _frame.replace("<anonymous>", fn.displayName);
                        }
                        {
                          if (typeof fn === "function") {
                            componentFrameCache.set(fn, _frame);
                          }
                        }
                        return _frame;
                      }
                    } while (s >= 1 && c >= 0);
                  }
                  break;
                }
              }
            }
          } finally {
            reentry = false;
            {
              ReactCurrentDispatcher.current = previousDispatcher;
              reenableLogs();
            }
            Error.prepareStackTrace = previousPrepareStackTrace;
          }
          var name = fn ? fn.displayName || fn.name : "";
          var syntheticFrame = name ? describeBuiltInComponentFrame(name) : "";
          {
            if (typeof fn === "function") {
              componentFrameCache.set(fn, syntheticFrame);
            }
          }
          return syntheticFrame;
        }
        function describeFunctionComponentFrame(fn, source, ownerFn) {
          {
            return describeNativeComponentFrame(fn, false);
          }
        }
        function shouldConstruct(Component) {
          var prototype = Component.prototype;
          return !!(prototype && prototype.isReactComponent);
        }
        function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
          if (type == null) {
            return "";
          }
          if (typeof type === "function") {
            {
              return describeNativeComponentFrame(type, shouldConstruct(type));
            }
          }
          if (typeof type === "string") {
            return describeBuiltInComponentFrame(type);
          }
          switch (type) {
            case REACT_SUSPENSE_TYPE:
              return describeBuiltInComponentFrame("Suspense");
            case REACT_SUSPENSE_LIST_TYPE:
              return describeBuiltInComponentFrame("SuspenseList");
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_FORWARD_REF_TYPE:
                return describeFunctionComponentFrame(type.render);
              case REACT_MEMO_TYPE:
                return describeUnknownElementTypeFrameInDEV(type.type, source, ownerFn);
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return describeUnknownElementTypeFrameInDEV(init(payload), source, ownerFn);
                } catch (x) {
                }
              }
            }
          }
          return "";
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var loggedTypeFailures = {};
        var ReactDebugCurrentFrame = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame.setExtraStackFrame(null);
            }
          }
        }
        function checkPropTypes(typeSpecs, values, location, componentName, element) {
          {
            var has = Function.call.bind(hasOwnProperty);
            for (var typeSpecName in typeSpecs) {
              if (has(typeSpecs, typeSpecName)) {
                var error$1 = void 0;
                try {
                  if (typeof typeSpecs[typeSpecName] !== "function") {
                    var err = Error((componentName || "React class") + ": " + location + " type `" + typeSpecName + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof typeSpecs[typeSpecName] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                    err.name = "Invariant Violation";
                    throw err;
                  }
                  error$1 = typeSpecs[typeSpecName](values, typeSpecName, componentName, location, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
                } catch (ex) {
                  error$1 = ex;
                }
                if (error$1 && !(error$1 instanceof Error)) {
                  setCurrentlyValidatingElement(element);
                  error("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", componentName || "React class", location, typeSpecName, typeof error$1);
                  setCurrentlyValidatingElement(null);
                }
                if (error$1 instanceof Error && !(error$1.message in loggedTypeFailures)) {
                  loggedTypeFailures[error$1.message] = true;
                  setCurrentlyValidatingElement(element);
                  error("Failed %s type: %s", location, error$1.message);
                  setCurrentlyValidatingElement(null);
                }
              }
            }
          }
        }
        var isArrayImpl = Array.isArray;
        function isArray(a) {
          return isArrayImpl(a);
        }
        function typeName(value) {
          {
            var hasToStringTag = typeof Symbol === "function" && Symbol.toStringTag;
            var type = hasToStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            return type;
          }
        }
        function willCoercionThrow(value) {
          {
            try {
              testStringCoercion(value);
              return false;
            } catch (e) {
              return true;
            }
          }
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          {
            if (willCoercionThrow(value)) {
              error("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", typeName(value));
              return testStringCoercion(value);
            }
          }
        }
        var ReactCurrentOwner = ReactSharedInternals.ReactCurrentOwner;
        var RESERVED_PROPS = {
          key: true,
          ref: true,
          __self: true,
          __source: true
        };
        var specialPropKeyWarningShown;
        var specialPropRefWarningShown;
        function hasValidRef(config2) {
          {
            if (hasOwnProperty.call(config2, "ref")) {
              var getter = Object.getOwnPropertyDescriptor(config2, "ref").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config2.ref !== void 0;
        }
        function hasValidKey(config2) {
          {
            if (hasOwnProperty.call(config2, "key")) {
              var getter = Object.getOwnPropertyDescriptor(config2, "key").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config2.key !== void 0;
        }
        function warnIfStringRefCannotBeAutoConverted(config2, self2) {
          {
            if (typeof config2.ref === "string" && ReactCurrentOwner.current && self2) ;
          }
        }
        function defineKeyPropWarningGetter(props, displayName) {
          {
            var warnAboutAccessingKey = function() {
              if (!specialPropKeyWarningShown) {
                specialPropKeyWarningShown = true;
                error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            };
            warnAboutAccessingKey.isReactWarning = true;
            Object.defineProperty(props, "key", {
              get: warnAboutAccessingKey,
              configurable: true
            });
          }
        }
        function defineRefPropWarningGetter(props, displayName) {
          {
            var warnAboutAccessingRef = function() {
              if (!specialPropRefWarningShown) {
                specialPropRefWarningShown = true;
                error("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            };
            warnAboutAccessingRef.isReactWarning = true;
            Object.defineProperty(props, "ref", {
              get: warnAboutAccessingRef,
              configurable: true
            });
          }
        }
        var ReactElement = function(type, key, ref, self2, source, owner, props) {
          var element = {
            // This tag allows us to uniquely identify this as a React Element
            $$typeof: REACT_ELEMENT_TYPE,
            // Built-in properties that belong on the element
            type,
            key,
            ref,
            props,
            // Record the component responsible for creating this element.
            _owner: owner
          };
          {
            element._store = {};
            Object.defineProperty(element._store, "validated", {
              configurable: false,
              enumerable: false,
              writable: true,
              value: false
            });
            Object.defineProperty(element, "_self", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: self2
            });
            Object.defineProperty(element, "_source", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: source
            });
            if (Object.freeze) {
              Object.freeze(element.props);
              Object.freeze(element);
            }
          }
          return element;
        };
        function jsxDEV(type, config2, maybeKey, source, self2) {
          {
            var propName;
            var props = {};
            var key = null;
            var ref = null;
            if (maybeKey !== void 0) {
              {
                checkKeyStringCoercion(maybeKey);
              }
              key = "" + maybeKey;
            }
            if (hasValidKey(config2)) {
              {
                checkKeyStringCoercion(config2.key);
              }
              key = "" + config2.key;
            }
            if (hasValidRef(config2)) {
              ref = config2.ref;
              warnIfStringRefCannotBeAutoConverted(config2, self2);
            }
            for (propName in config2) {
              if (hasOwnProperty.call(config2, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                props[propName] = config2[propName];
              }
            }
            if (type && type.defaultProps) {
              var defaultProps = type.defaultProps;
              for (propName in defaultProps) {
                if (props[propName] === void 0) {
                  props[propName] = defaultProps[propName];
                }
              }
            }
            if (key || ref) {
              var displayName = typeof type === "function" ? type.displayName || type.name || "Unknown" : type;
              if (key) {
                defineKeyPropWarningGetter(props, displayName);
              }
              if (ref) {
                defineRefPropWarningGetter(props, displayName);
              }
            }
            return ReactElement(type, key, ref, self2, source, ReactCurrentOwner.current, props);
          }
        }
        var ReactCurrentOwner$1 = ReactSharedInternals.ReactCurrentOwner;
        var ReactDebugCurrentFrame$1 = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement$1(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame$1.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame$1.setExtraStackFrame(null);
            }
          }
        }
        var propTypesMisspellWarningShown;
        {
          propTypesMisspellWarningShown = false;
        }
        function isValidElement(object) {
          {
            return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
          }
        }
        function getDeclarationErrorAddendum() {
          {
            if (ReactCurrentOwner$1.current) {
              var name = getComponentNameFromType(ReactCurrentOwner$1.current.type);
              if (name) {
                return "\n\nCheck the render method of `" + name + "`.";
              }
            }
            return "";
          }
        }
        function getSourceInfoErrorAddendum(source) {
          {
            return "";
          }
        }
        var ownerHasKeyUseWarning = {};
        function getCurrentComponentErrorInfo(parentType) {
          {
            var info = getDeclarationErrorAddendum();
            if (!info) {
              var parentName = typeof parentType === "string" ? parentType : parentType.displayName || parentType.name;
              if (parentName) {
                info = "\n\nCheck the top-level render call using <" + parentName + ">.";
              }
            }
            return info;
          }
        }
        function validateExplicitKey(element, parentType) {
          {
            if (!element._store || element._store.validated || element.key != null) {
              return;
            }
            element._store.validated = true;
            var currentComponentErrorInfo = getCurrentComponentErrorInfo(parentType);
            if (ownerHasKeyUseWarning[currentComponentErrorInfo]) {
              return;
            }
            ownerHasKeyUseWarning[currentComponentErrorInfo] = true;
            var childOwner = "";
            if (element && element._owner && element._owner !== ReactCurrentOwner$1.current) {
              childOwner = " It was passed a child from " + getComponentNameFromType(element._owner.type) + ".";
            }
            setCurrentlyValidatingElement$1(element);
            error('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', currentComponentErrorInfo, childOwner);
            setCurrentlyValidatingElement$1(null);
          }
        }
        function validateChildKeys(node, parentType) {
          {
            if (typeof node !== "object") {
              return;
            }
            if (isArray(node)) {
              for (var i = 0; i < node.length; i++) {
                var child = node[i];
                if (isValidElement(child)) {
                  validateExplicitKey(child, parentType);
                }
              }
            } else if (isValidElement(node)) {
              if (node._store) {
                node._store.validated = true;
              }
            } else if (node) {
              var iteratorFn = getIteratorFn(node);
              if (typeof iteratorFn === "function") {
                if (iteratorFn !== node.entries) {
                  var iterator = iteratorFn.call(node);
                  var step;
                  while (!(step = iterator.next()).done) {
                    if (isValidElement(step.value)) {
                      validateExplicitKey(step.value, parentType);
                    }
                  }
                }
              }
            }
          }
        }
        function validatePropTypes(element) {
          {
            var type = element.type;
            if (type === null || type === void 0 || typeof type === "string") {
              return;
            }
            var propTypes;
            if (typeof type === "function") {
              propTypes = type.propTypes;
            } else if (typeof type === "object" && (type.$$typeof === REACT_FORWARD_REF_TYPE || // Note: Memo only checks outer props here.
            // Inner props are checked in the reconciler.
            type.$$typeof === REACT_MEMO_TYPE)) {
              propTypes = type.propTypes;
            } else {
              return;
            }
            if (propTypes) {
              var name = getComponentNameFromType(type);
              checkPropTypes(propTypes, element.props, "prop", name, element);
            } else if (type.PropTypes !== void 0 && !propTypesMisspellWarningShown) {
              propTypesMisspellWarningShown = true;
              var _name = getComponentNameFromType(type);
              error("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", _name || "Unknown");
            }
            if (typeof type.getDefaultProps === "function" && !type.getDefaultProps.isReactClassApproved) {
              error("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
            }
          }
        }
        function validateFragmentProps(fragment) {
          {
            var keys = Object.keys(fragment.props);
            for (var i = 0; i < keys.length; i++) {
              var key = keys[i];
              if (key !== "children" && key !== "key") {
                setCurrentlyValidatingElement$1(fragment);
                error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", key);
                setCurrentlyValidatingElement$1(null);
                break;
              }
            }
            if (fragment.ref !== null) {
              setCurrentlyValidatingElement$1(fragment);
              error("Invalid attribute `ref` supplied to `React.Fragment`.");
              setCurrentlyValidatingElement$1(null);
            }
          }
        }
        var didWarnAboutKeySpread = {};
        function jsxWithValidation(type, props, key, isStaticChildren, source, self2) {
          {
            var validType = isValidElementType(type);
            if (!validType) {
              var info = "";
              if (type === void 0 || typeof type === "object" && type !== null && Object.keys(type).length === 0) {
                info += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";
              }
              var sourceInfo = getSourceInfoErrorAddendum();
              if (sourceInfo) {
                info += sourceInfo;
              } else {
                info += getDeclarationErrorAddendum();
              }
              var typeString;
              if (type === null) {
                typeString = "null";
              } else if (isArray(type)) {
                typeString = "array";
              } else if (type !== void 0 && type.$$typeof === REACT_ELEMENT_TYPE) {
                typeString = "<" + (getComponentNameFromType(type.type) || "Unknown") + " />";
                info = " Did you accidentally export a JSX literal instead of a component?";
              } else {
                typeString = typeof type;
              }
              error("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", typeString, info);
            }
            var element = jsxDEV(type, props, key, source, self2);
            if (element == null) {
              return element;
            }
            if (validType) {
              var children = props.children;
              if (children !== void 0) {
                if (isStaticChildren) {
                  if (isArray(children)) {
                    for (var i = 0; i < children.length; i++) {
                      validateChildKeys(children[i], type);
                    }
                    if (Object.freeze) {
                      Object.freeze(children);
                    }
                  } else {
                    error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
                  }
                } else {
                  validateChildKeys(children, type);
                }
              }
            }
            {
              if (hasOwnProperty.call(props, "key")) {
                var componentName = getComponentNameFromType(type);
                var keys = Object.keys(props).filter(function(k) {
                  return k !== "key";
                });
                var beforeExample = keys.length > 0 ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
                if (!didWarnAboutKeySpread[componentName + beforeExample]) {
                  var afterExample = keys.length > 0 ? "{" + keys.join(": ..., ") + ": ...}" : "{}";
                  error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', beforeExample, componentName, afterExample, componentName);
                  didWarnAboutKeySpread[componentName + beforeExample] = true;
                }
              }
            }
            if (type === REACT_FRAGMENT_TYPE) {
              validateFragmentProps(element);
            } else {
              validatePropTypes(element);
            }
            return element;
          }
        }
        function jsxWithValidationStatic(type, props, key) {
          {
            return jsxWithValidation(type, props, key, true);
          }
        }
        function jsxWithValidationDynamic(type, props, key) {
          {
            return jsxWithValidation(type, props, key, false);
          }
        }
        var jsx = jsxWithValidationDynamic;
        var jsxs = jsxWithValidationStatic;
        reactJsxRuntime_development.Fragment = REACT_FRAGMENT_TYPE;
        reactJsxRuntime_development.jsx = jsx;
        reactJsxRuntime_development.jsxs = jsxs;
      })();
    }
    return reactJsxRuntime_development;
  }
  var hasRequiredJsxRuntime;
  function requireJsxRuntime() {
    if (hasRequiredJsxRuntime) return jsxRuntime.exports;
    hasRequiredJsxRuntime = 1;
    {
      jsxRuntime.exports = requireReactJsxRuntime_development();
    }
    return jsxRuntime.exports;
  }
  var jsxRuntimeExports = requireJsxRuntime();
  const createRemoteComponentRegistry = () => {
    const componentMetadataLookup = /* @__PURE__ */ new Map();
    const componentNameByComponentMap = /* @__PURE__ */ new Map();
    const registerComponent = (component, componentName, fragmentProps) => {
      componentNameByComponentMap.set(component, componentName);
      componentMetadataLookup.set(componentName, {
        fragmentPropsSet: new Set(fragmentProps),
        fragmentPropsArray: fragmentProps
      });
      return component;
    };
    return {
      getComponentName: (component) => {
        const componentName = componentNameByComponentMap.get(component);
        if (!componentName) {
          return null;
        }
        return componentName;
      },
      getComponentNames: () => [...componentMetadataLookup.keys()],
      isAllowedComponentName: (componentName) => {
        return componentMetadataLookup.has(componentName);
      },
      isComponentFragmentProp: (componentName, propName) => {
        const componentMetadata = componentMetadataLookup.get(componentName);
        if (!componentMetadata) {
          return false;
        }
        return componentMetadata.fragmentPropsSet.has(propName);
      },
      getComponentFragmentPropNames: (componentName) => {
        const componentMetadata = componentMetadataLookup.get(componentName);
        if (!componentMetadata) {
          return [];
        }
        const { fragmentPropsArray } = componentMetadata;
        return fragmentPropsArray;
      },
      createAndRegisterRemoteReactComponent: (componentName, options = {}) => {
        const { fragmentProps = [] } = options;
        const remoteReactComponent = react.createRemoteReactComponent(componentName, {
          fragmentProps
        });
        return registerComponent(remoteReactComponent, componentName, fragmentProps);
      },
      createAndRegisterRemoteCompoundReactComponent: (componentName, options) => {
        const { fragmentProps = [] } = options;
        const RemoteComponentType = react.createRemoteReactComponent(componentName, {
          fragmentProps
        });
        const CompoundFunctionComponentType = typeof RemoteComponentType === "function" ? RemoteComponentType : (props) => jsxRuntimeExports.jsx(RemoteComponentType, { ...props });
        Object.assign(CompoundFunctionComponentType, options.compoundComponentProperties);
        return registerComponent(CompoundFunctionComponentType, componentName, fragmentProps);
      }
    };
  };
  const __hubSpotComponentRegistry = createRemoteComponentRegistry();
  const { createAndRegisterRemoteReactComponent: createAndRegisterRemoteReactComponent$1, createAndRegisterRemoteCompoundReactComponent } = __hubSpotComponentRegistry;
  createAndRegisterRemoteReactComponent$1("Accordion");
  const Alert = createAndRegisterRemoteReactComponent$1("Alert");
  const AutoGrid = createAndRegisterRemoteReactComponent$1("AutoGrid");
  createAndRegisterRemoteReactComponent$1("ExperimentalAutoGrid");
  createAndRegisterRemoteReactComponent$1("BarChart");
  const Box = createAndRegisterRemoteReactComponent$1("Box");
  createAndRegisterRemoteReactComponent$1("ExperimentalBox");
  const Button = createAndRegisterRemoteReactComponent$1("Button", { fragmentProps: ["overlay"] });
  createAndRegisterRemoteReactComponent$1("ExperimentalButton", { fragmentProps: ["overlay"] });
  createAndRegisterRemoteReactComponent$1("ButtonRow");
  createAndRegisterRemoteReactComponent$1("ExperimentalButtonRow");
  createAndRegisterRemoteReactComponent$1("Card");
  createAndRegisterRemoteReactComponent$1("ExperimentalCenter");
  createAndRegisterRemoteReactComponent$1("Checkbox");
  createAndRegisterRemoteReactComponent$1("ExperimentalCheckbox");
  createAndRegisterRemoteReactComponent$1("CurrencyInput");
  createAndRegisterRemoteReactComponent$1("ExperimentalCurrencyInput");
  createAndRegisterRemoteReactComponent$1("DateInput");
  createAndRegisterRemoteReactComponent$1("ExperimentalDateInput");
  createAndRegisterRemoteReactComponent$1("DescriptionList");
  createAndRegisterRemoteReactComponent$1("DescriptionListItem");
  const Divider = createAndRegisterRemoteReactComponent$1("Divider");
  const DropdownSubComponents = {
    /**
     * The `Dropdown.ButtonItem` component represents a single option within a `Dropdown` menu. Use this component as a child of the `Dropdown` component.
     *
     * **Links:**
     *
     * - [Docs](https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensions/ui-components/standard-components/dropdown)
     */
    ButtonItem: createAndRegisterRemoteReactComponent$1("DropdownButtonItem", { fragmentProps: ["overlay"] })
  };
  createAndRegisterRemoteCompoundReactComponent("Dropdown", { compoundComponentProperties: DropdownSubComponents });
  createAndRegisterRemoteReactComponent$1("EmptyState");
  createAndRegisterRemoteReactComponent$1("ErrorState");
  createAndRegisterRemoteReactComponent$1("ExperimentalExpandableText");
  createAndRegisterRemoteReactComponent$1("ExperimentalFileInput");
  createAndRegisterRemoteReactComponent$1("FileUpload");
  createAndRegisterRemoteReactComponent$1("FileViewer");
  const Flex = createAndRegisterRemoteReactComponent$1("Flex");
  createAndRegisterRemoteReactComponent$1("ExperimentalFlex");
  createAndRegisterRemoteReactComponent$1("Form");
  createAndRegisterRemoteReactComponent$1("ExperimentalGrid");
  createAndRegisterRemoteReactComponent$1("ExperimentalGridItem");
  const Heading = createAndRegisterRemoteReactComponent$1("Heading");
  const Icon = createAndRegisterRemoteReactComponent$1("Icon");
  createAndRegisterRemoteReactComponent$1("ExperimentalIframe");
  createAndRegisterRemoteReactComponent$1("Illustration");
  createAndRegisterRemoteReactComponent$1("Image", { fragmentProps: ["overlay"] });
  createAndRegisterRemoteReactComponent$1("Inline");
  createAndRegisterRemoteReactComponent$1("ExperimentalInline");
  createAndRegisterRemoteReactComponent$1("Input");
  createAndRegisterRemoteReactComponent$1("ExperimentalInput");
  createAndRegisterRemoteReactComponent$1("LineChart");
  const Link = createAndRegisterRemoteReactComponent$1("Link", { fragmentProps: ["overlay"] });
  const List = createAndRegisterRemoteReactComponent$1("List");
  createAndRegisterRemoteReactComponent$1("LoadingButton", { fragmentProps: ["overlay"] });
  createAndRegisterRemoteReactComponent$1("ExperimentalLoadingButton", { fragmentProps: ["overlay"] });
  const LoadingSpinner = createAndRegisterRemoteReactComponent$1("LoadingSpinner");
  createAndRegisterRemoteReactComponent$1("ExperimentalMediaObject", { fragmentProps: ["itemRight", "itemLeft"] });
  createAndRegisterRemoteReactComponent$1("Modal");
  createAndRegisterRemoteReactComponent$1("ModalBody");
  createAndRegisterRemoteReactComponent$1("ModalFooter");
  createAndRegisterRemoteReactComponent$1("MultiSelect");
  createAndRegisterRemoteReactComponent$1("ExperimentalMultiSelect");
  createAndRegisterRemoteReactComponent$1("NumberInput");
  createAndRegisterRemoteReactComponent$1("ExperimentalNumberInput");
  const PageBreadcrumbsSubComponents = {
    /**
     * The `PageBreadcrumbs.Current` component renders the breadcrumb for the current page. Use it as the last child of `PageBreadcrumbs`.
     *
     * **Links:**
     *
     * - [Docs](https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensions/ui-components/app-page-components/page-breadcrumbs)
     */
    Current: createAndRegisterRemoteReactComponent$1("PageBreadcrumbsCurrent"),
    /**
     * The `PageBreadcrumbs.PageLink` component renders a breadcrumb that navigates to another page in your app. Use it as a child of `PageBreadcrumbs`.
     *
     * **Links:**
     *
     * - [Docs](https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensions/ui-components/app-page-components/page-breadcrumbs)
     */
    PageLink: createAndRegisterRemoteReactComponent$1("PageBreadcrumbsPageLink")
  };
  createAndRegisterRemoteCompoundReactComponent("PageBreadcrumbs", { compoundComponentProperties: PageBreadcrumbsSubComponents });
  const PageHeaderSubComponents = {
    /**
     * The `PageHeader.Link` component renders a page header action that opens a URL or runs a click handler. Use it inside `PageHeader.PrimaryAction` or `PageHeader.SecondaryActions`.
     *
     * **Links:**
     *
     * - [Docs](https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensibility/ui-components/app-page-components/page-header#pageheader-link)
     */
    Link: createAndRegisterRemoteReactComponent$1("PageHeaderLink"),
    /**
     * The `PageHeader.PageLink` component renders a page header action that navigates to another page in your app. Use it inside `PageHeader.PrimaryAction` or `PageHeader.SecondaryActions`.
     *
     * **Links:**
     *
     * - [Docs](https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensibility/ui-components/app-page-components/page-header#pageheader-pagelink)
     */
    PageLink: createAndRegisterRemoteReactComponent$1("PageHeaderPageLink"),
    /**
     * The `PageHeader.PrimaryAction` component renders the main action button in the page header. Use it as a child of `PageHeader`, with a single `PageHeader.PageLink` or `PageHeader.Link` as its child.
     *
     * **Links:**
     *
     * - [Docs](https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensibility/ui-components/app-page-components/page-header#pageheader-primaryaction)
     */
    PrimaryAction: createAndRegisterRemoteReactComponent$1("PageHeaderPrimaryAction"),
    /**
     * The `PageHeader.SecondaryActions` component groups additional actions into a menu in the page header. Use it as a child of `PageHeader`, with one or more `PageHeader.PageLink` or `PageHeader.Link` components as its children.
     *
     * **Links:**
     *
     * - [Docs](https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensibility/ui-components/app-page-components/page-header#pageheader-secondaryactions)
     */
    SecondaryActions: createAndRegisterRemoteReactComponent$1("PageHeaderSecondaryActions")
  };
  createAndRegisterRemoteCompoundReactComponent("PageHeader", { compoundComponentProperties: PageHeaderSubComponents });
  createAndRegisterRemoteReactComponent$1("PageLink");
  createAndRegisterRemoteReactComponent$1("PageSideNavItem", { fragmentProps: ["iconLeft", "iconRight"] });
  createAndRegisterRemoteReactComponent$1("PageTitle");
  createAndRegisterRemoteReactComponent$1("Panel");
  createAndRegisterRemoteReactComponent$1("PanelBody");
  createAndRegisterRemoteReactComponent$1("PanelFooter");
  createAndRegisterRemoteReactComponent$1("PanelSection");
  createAndRegisterRemoteReactComponent$1("ExperimentalPieChart");
  createAndRegisterRemoteReactComponent$1("ProgressBar");
  createAndRegisterRemoteReactComponent$1("RadioButton");
  createAndRegisterRemoteReactComponent$1("ExperimentalRadioButton");
  createAndRegisterRemoteReactComponent$1("ScoreCircle");
  createAndRegisterRemoteReactComponent$1("SearchInput");
  createAndRegisterRemoteReactComponent$1("ExperimentalSearchInput");
  createAndRegisterRemoteReactComponent$1("Select");
  createAndRegisterRemoteReactComponent$1("ExperimentalSelect");
  createAndRegisterRemoteReactComponent$1("ExperimentalSettingsView");
  createAndRegisterRemoteReactComponent$1("SideNav");
  createAndRegisterRemoteReactComponent$1("SideNavItem", { fragmentProps: ["iconLeft", "iconRight"] });
  createAndRegisterRemoteReactComponent$1("Spacer");
  createAndRegisterRemoteReactComponent$1("Stack");
  createAndRegisterRemoteReactComponent$1("ExperimentalStack2");
  createAndRegisterRemoteReactComponent$1("Statistics");
  createAndRegisterRemoteReactComponent$1("StatisticsItem");
  createAndRegisterRemoteReactComponent$1("StatisticsTrend");
  const StatusTag = createAndRegisterRemoteReactComponent$1("StatusTag");
  createAndRegisterRemoteReactComponent$1("StepIndicator");
  createAndRegisterRemoteReactComponent$1("StepperInput");
  createAndRegisterRemoteReactComponent$1("ExperimentalStepperInput");
  const Tab = createAndRegisterRemoteReactComponent$1("Tab");
  const Table = createAndRegisterRemoteReactComponent$1("Table");
  const TableBody = createAndRegisterRemoteReactComponent$1("TableBody");
  const TableCell = createAndRegisterRemoteReactComponent$1("TableCell");
  createAndRegisterRemoteReactComponent$1("TableFooter");
  const TableHead = createAndRegisterRemoteReactComponent$1("TableHead");
  const TableHeader = createAndRegisterRemoteReactComponent$1("TableHeader");
  const TableRow = createAndRegisterRemoteReactComponent$1("TableRow");
  const Tabs = createAndRegisterRemoteReactComponent$1("Tabs");
  const Tag = createAndRegisterRemoteReactComponent$1("Tag", { fragmentProps: ["overlay"] });
  const Text = createAndRegisterRemoteReactComponent$1("Text");
  createAndRegisterRemoteReactComponent$1("TextArea");
  createAndRegisterRemoteReactComponent$1("ExperimentalTextArea");
  const Tile = createAndRegisterRemoteReactComponent$1("Tile");
  createAndRegisterRemoteReactComponent$1("TimeInput");
  createAndRegisterRemoteReactComponent$1("ExperimentalTimeInput");
  createAndRegisterRemoteReactComponent$1("Toggle");
  createAndRegisterRemoteReactComponent$1("ExperimentalToggle");
  createAndRegisterRemoteReactComponent$1("ToggleGroup");
  const Tooltip = createAndRegisterRemoteReactComponent$1("Tooltip");
  const { createAndRegisterRemoteReactComponent } = __hubSpotComponentRegistry;
  createAndRegisterRemoteReactComponent("Textarea");
  const CrmPropertyList = createAndRegisterRemoteReactComponent("CrmPropertyList");
  createAndRegisterRemoteReactComponent("CrmAssociationTable");
  createAndRegisterRemoteReactComponent("CrmDataHighlight");
  createAndRegisterRemoteReactComponent("CrmReport");
  createAndRegisterRemoteReactComponent("CrmAssociationPivot");
  createAndRegisterRemoteReactComponent("CrmAssociationPropertyList");
  createAndRegisterRemoteReactComponent("CrmAssociationStageTracker");
  createAndRegisterRemoteReactComponent("CrmSimpleDeadline");
  createAndRegisterRemoteReactComponent("CrmStageTracker");
  createAndRegisterRemoteReactComponent("CrmStatistics");
  createAndRegisterRemoteReactComponent("CrmActionButton");
  createAndRegisterRemoteReactComponent("CrmActionLink");
  createAndRegisterRemoteReactComponent("CrmCardActions");
  createAndRegisterRemoteReactComponent("HeaderActions");
  createAndRegisterRemoteReactComponent("PrimaryHeaderActionButton", {
    fragmentProps: ["overlay"]
  });
  createAndRegisterRemoteReactComponent("SecondaryHeaderActionButton", {
    fragmentProps: ["overlay"]
  });
  function normalizeError(err, defaultMessage) {
    return err instanceof Error ? err : new Error(defaultMessage);
  }
  function useFetchLifecycle({ fetchFn, callbacks, deps, defaultErrorMessage = "An error occurred" }) {
    const fetchFnRef = require$$0.useRef(fetchFn);
    fetchFnRef.current = fetchFn;
    const callbacksRef = require$$0.useRef(callbacks);
    callbacksRef.current = callbacks;
    const defaultErrorMessageRef = require$$0.useRef(defaultErrorMessage);
    defaultErrorMessageRef.current = defaultErrorMessage;
    const refetchAbortRef = require$$0.useRef(null);
    const refetchCleanupRef = require$$0.useRef(null);
    require$$0.useEffect(() => {
      let cancelled = false;
      let cleanup = null;
      const signal = { cancelled: false, isRefetch: false };
      const fetchData = async () => {
        const context = { isRefetch: false };
        try {
          callbacksRef.current.onStart(context);
          const result = await fetchFnRef.current(signal);
          if (!cancelled) {
            callbacksRef.current.onSuccess(result.data, context);
            cleanup = result.cleanup ?? null;
          }
        } catch (err) {
          if (!cancelled) {
            callbacksRef.current.onError(normalizeError(err, defaultErrorMessageRef.current), context);
          }
        }
      };
      fetchData();
      return () => {
        cancelled = true;
        signal.cancelled = true;
        if (cleanup) {
          cleanup();
        }
        if (refetchCleanupRef.current) {
          refetchCleanupRef.current();
          refetchCleanupRef.current = null;
        }
      };
    }, deps);
    const refetch = require$$0.useCallback(async () => {
      if (refetchAbortRef.current) {
        refetchAbortRef.current.cancelled = true;
      }
      if (refetchCleanupRef.current) {
        refetchCleanupRef.current();
        refetchCleanupRef.current = null;
      }
      const abortSignal = { cancelled: false, isRefetch: true };
      refetchAbortRef.current = abortSignal;
      const context = { isRefetch: true };
      try {
        callbacksRef.current.onStart(context);
        const result = await fetchFnRef.current(abortSignal);
        if (!abortSignal.cancelled) {
          callbacksRef.current.onSuccess(result.data, context);
          refetchCleanupRef.current = result.cleanup ?? null;
        } else {
          if (result.cleanup) {
            result.cleanup();
          }
        }
      } catch (err) {
        if (!abortSignal.cancelled) {
          callbacksRef.current.onError(normalizeError(err, defaultErrorMessageRef.current), context);
        }
      } finally {
        if (refetchAbortRef.current === abortSignal) {
          refetchAbortRef.current = null;
        }
      }
    }, []);
    return { refetch };
  }
  const DEFAULT_PAGE_SIZE = 10;
  function calculatePaginationFlags(currentPage, hasMore) {
    return {
      hasNextPage: hasMore,
      hasPreviousPage: currentPage > 1
    };
  }
  function isPending(state) {
    return state.isLoading || state.nextCursor === void 0;
  }
  function createPaginatedHook(options) {
    const { hookName, fetchFn, extractPage, defaultOptions, defaultErrorMessage, initialTotal } = options;
    function createInitialState() {
      return {
        results: [],
        total: initialTotal,
        error: null,
        isLoading: true,
        isRefetching: false,
        currentPage: 1,
        hasMore: false,
        currentCursor: void 0,
        nextCursor: void 0,
        cursorHistory: []
      };
    }
    function paginatedReducer(state, action) {
      switch (action.type) {
        case "FETCH_START":
          return { ...state, isLoading: true, error: null };
        case "FETCH_SUCCESS":
          return {
            ...state,
            isLoading: false,
            error: null,
            results: action.payload.results,
            hasMore: action.payload.hasMore,
            nextCursor: action.payload.nextCursor,
            total: action.payload.total ?? state.total
          };
        case "FETCH_ERROR":
          return {
            ...state,
            isLoading: false,
            error: action.payload,
            results: [],
            total: initialTotal,
            hasMore: false,
            currentCursor: void 0,
            nextCursor: void 0
          };
        case "NEXT_PAGE":
          if (isPending(state)) {
            return state;
          }
          return {
            ...state,
            currentPage: state.currentPage + 1,
            cursorHistory: state.currentCursor !== void 0 ? [...state.cursorHistory, state.currentCursor] : state.cursorHistory,
            currentCursor: state.nextCursor,
            nextCursor: void 0
          };
        case "PREVIOUS_PAGE": {
          const newHistory = [...state.cursorHistory];
          const previousCursor = newHistory.pop();
          return {
            ...state,
            currentPage: Math.max(1, state.currentPage - 1),
            cursorHistory: newHistory,
            currentCursor: previousCursor,
            nextCursor: void 0
          };
        }
        case "RESET":
          return {
            ...state,
            currentPage: 1,
            results: [],
            total: initialTotal,
            isLoading: true,
            hasMore: false,
            error: null,
            currentCursor: void 0,
            nextCursor: void 0,
            cursorHistory: []
          };
        case "REFETCH_START":
          return { ...state, isRefetching: true, error: null };
        case "REFETCH_SUCCESS":
          return {
            ...state,
            isRefetching: false,
            error: null,
            results: action.payload.results,
            hasMore: action.payload.hasMore,
            nextCursor: action.payload.nextCursor,
            total: action.payload.total ?? state.total
          };
        case "REFETCH_ERROR":
          return { ...state, isRefetching: false, error: action.payload };
        default:
          return state;
      }
    }
    function usePaginatedHookInternal(config2, hookOptions = defaultOptions) {
      const pageSize = (config2 == null ? void 0 : config2.pageLength) ?? DEFAULT_PAGE_SIZE;
      const [state, dispatch] = require$$0.useReducer(paginatedReducer, void 0, createInitialState);
      const stableConfig = useStableValue(config2);
      const stableOptions = useStableValue(hookOptions);
      const [prevConfig, setPrevConfig] = require$$0.useState(stableConfig);
      if (prevConfig !== stableConfig) {
        setPrevConfig(stableConfig);
        dispatch({ type: "RESET" });
      }
      const nextPage = require$$0.useCallback(() => {
        if (calculatePaginationFlags(state.currentPage, state.hasMore).hasNextPage && !isPending(state)) {
          dispatch({ type: "NEXT_PAGE" });
        }
      }, [state.currentPage, state.hasMore, state.isLoading, state.nextCursor]);
      const previousPage = require$$0.useCallback(() => {
        if (calculatePaginationFlags(state.currentPage, state.hasMore).hasPreviousPage) {
          dispatch({ type: "PREVIOUS_PAGE" });
        }
      }, [state.currentPage, state.hasMore]);
      const reset = require$$0.useCallback(() => {
        if (calculatePaginationFlags(state.currentPage, state.hasMore).hasPreviousPage) {
          dispatch({ type: "RESET" });
        }
      }, [state.currentPage, state.hasMore]);
      const { refetch } = useFetchLifecycle({
        fetchFn: () => fetchFn(stableConfig, stableOptions, state.currentCursor, pageSize),
        callbacks: {
          onStart: ({ isRefetch }) => dispatch({ type: isRefetch ? "REFETCH_START" : "FETCH_START" }),
          onSuccess: (data, { isRefetch }) => {
            const page = extractPage(data);
            dispatch({
              type: isRefetch ? "REFETCH_SUCCESS" : "FETCH_SUCCESS",
              payload: page
            });
          },
          onError: (error, { isRefetch }) => dispatch({
            type: isRefetch ? "REFETCH_ERROR" : "FETCH_ERROR",
            payload: error
          })
        },
        deps: [
          stableConfig,
          stableOptions,
          state.currentPage,
          state.currentCursor,
          pageSize
        ],
        defaultErrorMessage
      });
      const paginationFlags = calculatePaginationFlags(state.currentPage, state.hasMore);
      return {
        results: state.results,
        total: state.total,
        error: state.error,
        isLoading: state.isLoading,
        isRefetching: state.isRefetching,
        refetch,
        pagination: {
          hasNextPage: paginationFlags.hasNextPage,
          hasPreviousPage: paginationFlags.hasPreviousPage,
          currentPage: state.currentPage,
          pageSize,
          nextPage,
          previousPage,
          reset
        }
      };
    }
    return hookName ? createMockAwareHook(hookName, usePaginatedHookInternal) : usePaginatedHookInternal;
  }
  function isCrmSearchResponse(data) {
    const d = data;
    if (d === null || typeof d !== "object" || !Array.isArray(d.results) || typeof d.total !== "number" || typeof d.hasMore !== "boolean") {
      return false;
    }
    return d.results.every((result) => result !== null && typeof result === "object" && typeof result.objectId === "number" && result.properties !== null && typeof result.properties === "object");
  }
  const fetchCrmSearch = async (request, options) => {
    let response;
    let result;
    try {
      response = await getWorkerGlobals().hsWorkerAPI.fetchCrmSearch(request, options);
      result = await response.json();
    } catch (error) {
      throw error instanceof Error ? error : new Error("Failed to fetch CRM search results: Unknown error");
    }
    if (result.error) {
      throw new Error(result.error);
    }
    if (!isCrmSearchResponse(result.data)) {
      throw new Error("Invalid response format");
    }
    return {
      data: result.data,
      cleanup: result.cleanup || (() => {
      })
    };
  };
  const DEFAULT_OPTIONS$7 = {};
  createPaginatedHook({
    hookName: "useCrmSearch",
    fetchFn: (config2, options, cursor, pageSize) => fetchCrmSearch({
      objectType: config2 == null ? void 0 : config2.objectType,
      properties: config2 == null ? void 0 : config2.properties,
      query: config2 == null ? void 0 : config2.query,
      filterGroups: config2 == null ? void 0 : config2.filterGroups,
      sorts: config2 == null ? void 0 : config2.sorts,
      pageLength: pageSize,
      after: cursor
    }, {
      propertiesToFormat: options.propertiesToFormat,
      formattingOptions: options.formattingOptions
    }),
    extractPage: (data) => ({
      results: data.results,
      hasMore: data.hasMore,
      nextCursor: data.after,
      total: data.total
    }),
    defaultOptions: DEFAULT_OPTIONS$7,
    defaultErrorMessage: "Failed to fetch CRM search results",
    initialTotal: 0
  });
  function createUnpaginatedHook(options) {
    const { hookName, fetchFn, extractData, defaultData, defaultOptions, defaultErrorMessage } = options;
    function createInitialState() {
      return {
        data: defaultData,
        error: null,
        isLoading: true,
        isRefetching: false
      };
    }
    function unpaginatedReducer(state, action) {
      switch (action.type) {
        case "FETCH_START":
          return { ...state, isLoading: true, error: null };
        case "FETCH_SUCCESS":
          return {
            ...state,
            isLoading: false,
            data: action.payload,
            error: null
          };
        case "FETCH_ERROR":
          return {
            ...state,
            isLoading: false,
            error: action.payload,
            data: defaultData
          };
        case "REFETCH_START":
          return { ...state, isRefetching: true, error: null };
        case "REFETCH_SUCCESS":
          return {
            ...state,
            isRefetching: false,
            data: action.payload,
            error: null
          };
        case "REFETCH_ERROR":
          return { ...state, isRefetching: false, error: action.payload };
        default:
          return state;
      }
    }
    function useUnpaginatedHookInternal(config2, hookOptions = defaultOptions) {
      const [state, dispatch] = require$$0.useReducer(unpaginatedReducer, void 0, createInitialState);
      const stableConfig = useStableValue(config2);
      const stableOptions = useStableValue(hookOptions);
      const { refetch } = useFetchLifecycle({
        fetchFn: (signal) => fetchFn(stableConfig, stableOptions, (progressiveData) => {
          if (!signal.cancelled) {
            dispatch({
              type: signal.isRefetch ? "REFETCH_SUCCESS" : "FETCH_SUCCESS",
              payload: extractData(progressiveData)
            });
          }
        }),
        callbacks: {
          onStart: ({ isRefetch }) => dispatch({ type: isRefetch ? "REFETCH_START" : "FETCH_START" }),
          onSuccess: (data, { isRefetch }) => dispatch({
            type: isRefetch ? "REFETCH_SUCCESS" : "FETCH_SUCCESS",
            payload: extractData(data)
          }),
          onError: (error, { isRefetch }) => dispatch({
            type: isRefetch ? "REFETCH_ERROR" : "FETCH_ERROR",
            payload: error
          })
        },
        deps: [stableConfig, stableOptions],
        defaultErrorMessage
      });
      return {
        data: state.data,
        error: state.error,
        isLoading: state.isLoading,
        isRefetching: state.isRefetching,
        refetch
      };
    }
    return hookName ? createMockAwareHook(hookName, useUnpaginatedHookInternal) : useUnpaginatedHookInternal;
  }
  async function fetchFromWorker({ call, isValid, fallbackMessage }) {
    let result;
    try {
      const response = await call();
      result = await response.json();
    } catch (error) {
      throw error instanceof Error ? error : new Error(fallbackMessage);
    }
    if (typeof result !== "object" || result === null) {
      throw new Error("Invalid response format");
    }
    if ("error" in result && result.error) {
      throw new Error(String(result.error));
    }
    if (!("data" in result) || !isValid(result.data)) {
      throw new Error("Invalid response format");
    }
    const { cleanup } = "cleanup" in result ? result : { cleanup: void 0 };
    return {
      data: result.data,
      cleanup: typeof cleanup === "function" ? () => cleanup() : () => {
      }
    };
  }
  function isRecordPropertiesResponse(data) {
    if (typeof data !== "object" || data === null) {
      return false;
    }
    return Object.values(data).every((value) => typeof value === "string" || value === null);
  }
  const fetchRecordProperties = (options) => fetchFromWorker({
    call: () => getWorkerGlobals().hsWorkerAPI.fetchRecordProperties(options),
    isValid: isRecordPropertiesResponse,
    fallbackMessage: "Failed to fetch record properties: Unknown error"
  });
  const DEFAULT_OPTIONS$6 = {};
  createUnpaginatedHook({
    fetchFn: (config2, options) => fetchRecordProperties({ ...config2, format: options }),
    extractData: (data) => data,
    defaultData: {},
    defaultOptions: DEFAULT_OPTIONS$6,
    defaultErrorMessage: "Failed to fetch record properties"
  });
  function isRecord$1(value) {
    return typeof value === "object" && value !== null;
  }
  function isRecordAssociationsResponse(data) {
    if (!isRecord$1(data) || !Array.isArray(data.results) || typeof data.hasMore !== "boolean" || data.nextAfter !== void 0 && typeof data.nextAfter !== "string") {
      return false;
    }
    return data.results.every((result) => isRecord$1(result) && typeof result.toObjectId === "number" && Array.isArray(result.associationTypes) && isRecord$1(result.properties));
  }
  const fetchRecordAssociations = (request) => fetchFromWorker({
    call: () => getWorkerGlobals().hsWorkerAPI.fetchRecordAssociations(request),
    isValid: isRecordAssociationsResponse,
    fallbackMessage: "Failed to fetch record associations: Unknown error"
  });
  const DEFAULT_OPTIONS$5 = {};
  createPaginatedHook({
    fetchFn: (config2, options, cursor, pageSize) => fetchRecordAssociations({
      fromObjectType: config2.fromObjectType,
      fromRecordId: config2.fromRecordId,
      toObjectType: config2.toObjectType,
      properties: config2.properties,
      pageSize,
      after: cursor,
      format: options
    }),
    extractPage: (data) => ({
      results: data.results,
      hasMore: data.hasMore,
      nextCursor: data.nextAfter
    }),
    defaultOptions: DEFAULT_OPTIONS$5,
    defaultErrorMessage: "Failed to fetch record associations"
  });
  function isRecord(value) {
    return typeof value === "object" && value !== null;
  }
  function isRecordSearchResponse(data) {
    if (!isRecord(data) || !Array.isArray(data.results) || typeof data.total !== "number" || typeof data.hasMore !== "boolean" || data.nextAfter !== void 0 && typeof data.nextAfter !== "string") {
      return false;
    }
    return data.results.every((result) => isRecord(result) && typeof result.objectId === "number" && isRecord(result.properties));
  }
  const fetchRecordSearch = (request) => fetchFromWorker({
    call: () => getWorkerGlobals().hsWorkerAPI.fetchRecordSearch(request),
    isValid: isRecordSearchResponse,
    fallbackMessage: "Failed to fetch record search results: Unknown error"
  });
  const DEFAULT_OPTIONS$4 = {};
  createPaginatedHook({
    fetchFn: (config2, options, cursor, pageSize) => fetchRecordSearch({
      objectType: config2.objectType,
      properties: config2.properties,
      query: config2.query,
      filterGroups: config2.filterGroups,
      sorts: config2.sorts,
      pageSize,
      after: cursor,
      format: options
    }),
    extractPage: (data) => ({
      results: data.results,
      hasMore: data.hasMore,
      nextCursor: data.nextAfter,
      total: data.total
    }),
    defaultOptions: DEFAULT_OPTIONS$4,
    defaultErrorMessage: "Failed to fetch record search results",
    initialTotal: 0
  });
  var siteUrl = "https://resultify.github.io/website-packages/";
  var config = {
    items: {
      templates: { place: "basics", unit: "templates", start: 3, max: 50 },
      sections: { place: "basics", unit: "sections", start: 10, max: 100 },
      menu: { place: "basics", options: { Simple: { start: 1 } } },
      header: { place: "basics" },
      footer: { place: "basics" },
      setup: { place: "basics" },
      kickoff: { place: "basics", type: "project" },
      training: { place: "basics", type: "project", unit: "sessions", start: 2, max: 40 },
      "blog-setups": {
        place: "blog",
        unit: "blogs",
        start: 1,
        max: 100,
        tier: "professional from 2"
      },
      "blog-list": { place: "blog" },
      "blog-post": { place: "blog" },
      "blog-recent": { place: "blog" },
      "custom-forms": { place: "shelf", unit: "forms", start: 1, max: 20 },
      search: { place: "shelf" },
      "landing-templates": { place: "shelf", unit: "templates", start: 1, max: 50 },
      "content-hours": { place: "shelf", type: "content", unit: "hours", start: 0, max: 900 },
      "migrate-posts": { place: "shelf", type: "content", unit: "hours", start: 0, max: 900 },
      "migrate-pages": { place: "shelf", type: "content", unit: "hours", start: 0, max: 900 },
      system: { place: "shelf" },
      "external-forms": {
        place: "shelf",
        status: "soon",
        options: { HubDB: { tier: "professional" }, "External API": { tier: "enterprise" } }
      },
      hubdb: { place: "shelf", unit: "modules", start: 1, max: 50, tier: "professional" },
      "crm-section": {
        place: "shelf",
        status: "soon",
        unit: "modules",
        start: 1,
        max: 50,
        tier: "professional"
      },
      "crm-custom-section": {
        place: "shelf",
        status: "soon",
        unit: "modules",
        start: 1,
        max: 50,
        tier: "enterprise"
      },
      "cookie-banner": { place: "shelf" },
      "product-catalogue": {
        place: "catalogue",
        tier: "professional",
        options: { "Dynamic pages: Simple": { start: 1 }, Custom: { unit: "hours" } }
      },
      "catalogue-custom": { place: "catalogue", unit: "hours", start: 0, max: 900 },
      "catalogue-crm": {
        place: "catalogue",
        status: "soon",
        tier: "professional",
        options: { "Dynamic pages: Simple": { start: 1 }, Custom: { unit: "hours" } }
      },
      "catalogue-objects": {
        place: "catalogue",
        status: "soon",
        tier: "enterprise",
        options: { "Dynamic pages: Simple": { start: 1 }, Custom: { unit: "hours" } }
      },
      "favorite-products": { place: "catalogue", unit: "sections", start: 1, max: 50 },
      "related-products": { place: "catalogue" },
      "custom-integration": {
        place: "shelf",
        unit: "build and design hours",
        start: 0,
        max: 900,
        tier: "professional"
      },
      membership: {
        place: "membership",
        status: "soon",
        tier: "professional",
        options: { Invitation: { start: 1 } }
      },
      "membership-groups": {
        place: "membership",
        unit: "access groups",
        start: 1,
        max: 100,
        tier: "enterprise from 3"
      },
      "membership-social": { place: "membership", status: "soon", tier: "enterprise" },
      "membership-area": {
        place: "membership",
        status: "soon",
        unit: "build and design hours",
        start: 0,
        max: 900
      }
    },
    rules: {
      "ai-variants-included": 5,
      "ai-variants-max": 20,
      "ai-variant-percent": 50,
      "ai-discount-percent": 20,
      "ai-discount-band-2-from": 50,
      "ai-discount-band-2-percent": 25,
      "ai-discount-band-3-from": 100,
      "ai-discount-band-3-percent": 30,
      "ai-feedback-included": 3,
      "ai-feedback-each": 3,
      "ai-feedback-max": 20,
      "nimbly-feedback-included": 3,
      "nimbly-feedback-each": 3,
      "nimbly-feedback-max": 20,
      "custom-feedback-included": 3,
      "custom-feedback-each": 5,
      "custom-feedback-max": 20,
      "ai-package": "",
      "nimbly-package": "",
      "custom-package": "growth",
      "none-package": "growth",
      "pm-percent": 15,
      "pm-none-design-percent": 50,
      "languages-included": 1,
      "languages-second": 14,
      "languages-each": 6,
      "languages-max": 60,
      "languages-growth-from": 2,
      "languages-professional-from": 51,
      "pages-start": 25,
      "pages-max": 200,
      "pages-professional-from": 31
    },
    linkCodes: [
      { id: "blog-setups", code: 1, options: [] },
      { id: "blog-list", code: 2, options: ["Simple", "Advanced"] },
      { id: "blog-list-count", code: 3, options: [] },
      { id: "blog-post", code: 4, options: ["Simple", "Advanced"] },
      { id: "blog-post-count", code: 5, options: [] },
      { id: "blog-recent", code: 6, options: [] },
      { id: "blog-recent-count", code: 7, options: [] },
      { id: "custom-forms", code: 8, options: [] },
      { id: "search", code: 9, options: ["Simple", "Advanced"] },
      { id: "landing-templates", code: 10, options: [] },
      { id: "content-hours", code: 11, options: [] },
      { id: "migrate-posts", code: 12, options: [] },
      { id: "migrate-pages", code: 13, options: [] },
      { id: "system", code: 14, options: [] },
      { id: "external-forms", code: 15, options: ["HubDB", "External API"] },
      { id: "hubdb", code: 16, options: [] },
      { id: "crm-section", code: 17, options: [] },
      { id: "crm-custom-section", code: 18, options: [] },
      { id: "cookie-banner", code: 19, options: [] },
      {
        id: "product-catalogue",
        code: 20,
        options: [
          "Module based",
          "Dynamic pages: Simple",
          "Dynamic pages: Filtered",
          "Dynamic pages: Multi-level",
          "Custom"
        ]
      },
      { id: "catalogue-custom", code: 21, options: [] },
      {
        id: "catalogue-crm",
        code: 22,
        options: [
          "Module based",
          "Dynamic pages: Simple",
          "Dynamic pages: Filtered",
          "Dynamic pages: Multi-level",
          "Custom"
        ]
      },
      {
        id: "catalogue-objects",
        code: 23,
        options: [
          "Module based",
          "Dynamic pages: Simple",
          "Dynamic pages: Filtered",
          "Dynamic pages: Multi-level",
          "Custom"
        ]
      },
      { id: "favorite-products", code: 24, options: [] },
      { id: "related-products", code: 25, options: [] },
      { id: "custom-integration", code: 26, options: [] },
      { id: "custom-integration-design", code: 27, options: [] },
      { id: "membership", code: 28, options: ["Invitation", "Self-registration", "SSO"] },
      { id: "membership-groups", code: 29, options: [] },
      { id: "membership-social", code: 30, options: [] },
      { id: "membership-area", code: 31, options: [] },
      { id: "membership-area-design", code: 32, options: [] },
      { id: "ai-design", code: 33, options: [] },
      { id: "ai-feedback", code: 34, options: [] },
      { id: "nimbly-design", code: 35, options: [] },
      { id: "nimbly-feedback", code: 36, options: [] },
      { id: "custom-design", code: 37, options: [] },
      { id: "custom-feedback", code: 38, options: [] },
      { id: "no-design", code: 39, options: [] },
      { id: "languages", code: 40, options: [] },
      { id: "templates", code: 41, options: [] },
      { id: "sections", code: 42, options: [] },
      { id: "menu", code: 43, options: ["Simple", "Advanced"] },
      { id: "header", code: 44, options: [] },
      { id: "footer", code: 45, options: [] },
      { id: "setup", code: 46, options: [] },
      { id: "kickoff", code: 47, options: [] },
      { id: "training", code: 48, options: [] }
    ]
  };
  var dealProps = {
    link: "estimate_link",
    rate: "estimate_hourly_rate",
    extra: "estimate_extra_discount",
    status: "estimate_status",
    hours: "estimate_hours",
    package: "estimate_package",
    quoteId: "estimate_quote_id",
    lineIds: "estimate_line_ids"
  };
  var windowParams = {
    session: "deal-save",
    deal: "deal",
    portal: "portal",
    form: "form"
  };
  var hubspotProps = {
    lineName: "name",
    quantity: "quantity",
    price: "price",
    discountPercent: "hs_discount_percentage",
    discountAmount: "discount",
    position: "hs_position_on_quote"
  };
  var quoteDays = 30;
  var statusStarts = {
    saved: "Estimate saved",
    quoted: "Draft quote made",
    notDone: "Not done"
  };
  function discountNote(ai, extra) {
    if (ai > 0 && extra > 0)
      return `Discount on every line above: ${ai}% AI design + ${extra}% extra`;
    if (ai > 0)
      return `AI design discount: ${ai}% on every line above`;
    if (extra > 0)
      return `Extra discount: ${extra}% on every line above`;
    return null;
  }
  function editionNote(product) {
    return `Needs HubSpot ${product}: paid to HubSpot, not in this price`;
  }
  var hours_default = `id,item,option,help,ai-design,ai-build,nimbly-design,nimbly-build,custom-design,custom-build,package
templates,Page templates,,{build}h each to build,1,1,2,2,4,3,growth from 5
sections,Sections,,"Hero, cards, quote, FAQ and more. {build}h each",1,1,2,2,4,3,growth from 11
menu,Menu,Simple,"One level, touch-friendly on mobile",1,1,2,2,3,3,
menu,Menu,Advanced,"Multi-level mega menu, touch-friendly on mobile",3,4,4,6,8,12,growth
header,Global header,,"Logo, navigation and buttons",1,1,1,1,2,2,
footer,Global footer,,"Links, contact and legal",1,1,2,2,3,3,
setup,Setup and launch,,"Deploy, go-live checks, handover, DNS",2,10,2,10,4,12,
kickoff,Kick-off meeting,,"Starts the project with the client: goals, scope and plan",,3,,3,,3,
training,Training,,"Training for the client's editors, {build}h a session",,2,,2,,2,
blog-setups,Blogs,,With list and post templates,0,0,0,0,0,0,growth from 2
blog-list,List template,Simple,List with pagination,1,1,2,2,4,4,
blog-list,List template,Advanced,"Grid, favorites, filters, paging",2,2,3,3,6,6,growth
blog-post,Post template,Simple,Standard post template,1,1,2,2,4,4,
blog-post,Post template,Advanced,"Simple, plus related posts",2,2,3,3,6,6,growth
blog-recent,Recent blog posts,,Lists the latest posts,1,1,2,2,3,3,
custom-forms,Custom forms,,"HubSpot form with custom styling, faster loading. {build}h each",1,2,2,3,4,4,
search,Search,Simple,Search field and results page,1,1,2,2,4,3,
search,Search,Advanced,"Dialog with favorites, suggestions, results page",2,2,3,3,6,4,growth
landing-templates,Landing templates,,{build}h each to build,1,1,3,3,5,5,growth from 3
content-hours,Content,,Estimate for content work,,,,,,,
migrate-posts,Blog import,,Importing the old blog's posts,,,,,,,
migrate-pages,Page migration,,Moving the old site's pages,,,,,,,
system,Custom system templates,,Custom error and subscription pages,2,2,3,3,5,5,growth
external-forms,Forms with external data,HubDB,"A custom form filled from HubDB, or from an external API through a serverless function",0,0,0,0,0,0,growth
external-forms,Forms with external data,External API,,0,0,0,0,0,0,growth
hubdb,HubDB section,,"Library, directory, filterable list",3,3,5,5,8,12,growth
crm-section,CRM Object section,,,0,0,0,0,0,0,growth
crm-custom-section,Custom Object section,,,0,0,0,0,0,0,growth
cookie-banner,Custom cookie banner,,"A cookie banner built to the site's design, instead of HubSpot's",3,5,4,5,6,6,growth
product-catalogue,HubDB,Module based,"One product with sub-levels, no listing page",6,8,14,16,28,32,platform
product-catalogue,HubDB,Dynamic pages: Simple,"Listing page, pagination, product detail pages",4,6,10,12,20,26,platform
product-catalogue,HubDB,Dynamic pages: Filtered,"Simple, plus filters and sorting",6,8,14,16,28,34,platform
product-catalogue,HubDB,Dynamic pages: Multi-level,"Filtered, plus SEO category pages, breadcrumbs",10,14,20,24,36,48,platform
product-catalogue,HubDB,Custom,Hours entered by hand,,,,,,,platform
catalogue-custom,Custom catalogue,,,,,,,,,
catalogue-crm,CRM Object,Module based,"One product with sub-levels, no listing page",0,0,0,0,0,0,platform
catalogue-crm,CRM Object,Dynamic pages: Simple,"Listing page, pagination, product detail pages",0,0,0,0,0,0,platform
catalogue-crm,CRM Object,Dynamic pages: Filtered,"Simple, plus filters and sorting",0,0,0,0,0,0,platform
catalogue-crm,CRM Object,Dynamic pages: Multi-level,"Filtered, plus SEO category pages, breadcrumbs",0,0,0,0,0,0,platform
catalogue-crm,CRM Object,Custom,Hours entered by hand,,,,,,,platform
catalogue-objects,Custom Object,Module based,"One product with sub-levels, no listing page",0,0,0,0,0,0,platform
catalogue-objects,Custom Object,Dynamic pages: Simple,"Listing page, pagination, product detail pages",0,0,0,0,0,0,platform
catalogue-objects,Custom Object,Dynamic pages: Filtered,"Simple, plus filters and sorting",0,0,0,0,0,0,platform
catalogue-objects,Custom Object,Dynamic pages: Multi-level,"Filtered, plus SEO category pages, breadcrumbs",0,0,0,0,0,0,platform
catalogue-objects,Custom Object,Custom,Hours entered by hand,,,,,,,platform
favorite-products,Favorite products,,Section on a static page,3,3,4,4,8,8,platform
related-products,Related products,,On the product detail page,3,3,4,4,8,8,platform
custom-integration,Custom integration,,"A connection to another system, with its build and design hours entered",,,,,,,platform
membership,Memberships,Invitation,"Members are invited by email and set a password. The theme's sign-in, password and access pages, and the emails in the site's style",0,0,0,0,0,0,platform
membership,Memberships,Self-registration,"Visitors sign up themselves and confirm their email. Invitation's pages, plus sign-up, verification and consent",0,0,0,0,0,0,platform
membership,Memberships,SSO,"Members sign in with the client's identity provider (SAML or OpenID Connect), set up with their IT. It runs the sign-in pages and emails",0,0,0,0,0,0,platform
membership-groups,Access groups,,"Who sees what: a list or filter, the content it opens, a test as a member. {build}h each",0,0,0,0,0,0,platform
membership-social,Social sign-in,,Google or Microsoft on the sign-in page. The client gives the app keys,0,0,0,0,0,0,platform
membership-area,Member area,,"Pages with the member's own CRM data, such as their company, deals or tickets",,,,,,,platform
`;
  var designKinds = ["ai", "nimbly", "custom"];
  function buildKind(choice) {
    return choice === "none" ? "custom" : choice;
  }
  var liveHoursText = hours_default;
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    let wasQuoted = false;
    const endField = () => {
      row.push(field);
      field = "";
      wasQuoted = false;
    };
    const endRow = () => {
      endField();
      if (row.some((cell) => cell !== ""))
        rows.push(row);
      row = [];
    };
    const start = text.startsWith("\uFEFF") ? 1 : 0;
    for (let index = start; index < text.length; index += 1) {
      const char = text[index];
      if (quoted) {
        if (char !== '"')
          field += char;
        else if (text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else
          quoted = false;
      } else if (char === '"' && field === "" && !wasQuoted) {
        quoted = true;
        wasQuoted = true;
      } else if (char === ",")
        endField();
      else if (char === `
`)
        endRow();
      else if (char !== "\r")
        field += char;
    }
    if (quoted)
      throw new Error("The table has a quote that never closes");
    if (field !== "" || row.length > 0)
      endRow();
    return rows;
  }
  function readTable(text, names, what) {
    const [head, ...body] = parseCsv(text);
    if (!head)
      throw new Error(`${what} is empty`);
    if (head.length !== names.length || head.some((name, index) => name.trim() !== names[index])) {
      throw new Error(`${what}'s columns must be: ${names.join(", ")}`);
    }
    return body.map((cells, index) => {
      if (cells.length > names.length) {
        throw new Error(`${what}, line ${index + 2} (${cells[0]}) has ${cells.length} cells, not ${names.length}`);
      }
      const row = {};
      names.forEach((name, at) => {
        row[name] = (cells[at] ?? "").trim();
      });
      return row;
    });
  }
  var ruleNames = [
    "ai-variants-included",
    "ai-variants-max",
    "ai-variant-percent",
    "ai-discount-percent",
    "ai-discount-band-2-from",
    "ai-discount-band-2-percent",
    "ai-discount-band-3-from",
    "ai-discount-band-3-percent",
    "ai-feedback-included",
    "ai-feedback-each",
    "ai-feedback-max",
    "nimbly-feedback-included",
    "nimbly-feedback-each",
    "nimbly-feedback-max",
    "custom-feedback-included",
    "custom-feedback-each",
    "custom-feedback-max",
    "ai-package",
    "nimbly-package",
    "custom-package",
    "none-package",
    "pm-percent",
    "pm-none-design-percent",
    "languages-included",
    "languages-second",
    "languages-each",
    "languages-max",
    "languages-growth-from",
    "languages-professional-from",
    "pages-start",
    "pages-max",
    "pages-professional-from"
  ];
  function withCodes(entries, items) {
    const out = entries.map((entry) => ({ ...entry, options: [...entry.options] }));
    const byId = new Map(out.map((entry) => [entry.id, entry]));
    let highest = Math.max(0, ...out.map((entry) => entry.code));
    for (const { id, option } of items) {
      let entry = byId.get(id);
      if (!entry) {
        highest += 1;
        entry = { id, code: highest, options: [] };
        out.push(entry);
        byId.set(id, entry);
      }
      if (option && !entry.options.includes(option))
        entry.options.push(option);
    }
    return out;
  }
  var hoursColumns = [
    "id",
    "item",
    "option",
    "help",
    "ai-design",
    "ai-build",
    "nimbly-design",
    "nimbly-build",
    "custom-design",
    "custom-build",
    "package"
  ];
  function parseHours(text) {
    return readTable(text, hoursColumns, "hours.csv");
  }
  function rowsFrom(rows, config2) {
    return rows.map((row) => {
      var _a2;
      const item = config2.items[row.id];
      if (!item)
        throw new Error(`config.ts has no item ${row.id}: every row of hours.csv needs one`);
      const own = row.option ? (_a2 = item.options) == null ? void 0 : _a2[row.option] : void 0;
      const value = (field) => String((own == null ? void 0 : own[field]) ?? item[field] ?? "");
      return {
        id: row.id,
        item: row.item,
        option: row.option,
        place: item.place,
        type: item.type ?? "",
        status: value("status"),
        unit: value("unit"),
        start: value("start"),
        max: value("max"),
        "build-ai": row["ai-build"],
        "build-nimbly": row["nimbly-build"],
        "build-custom": row["custom-build"],
        "design-ai": row["ai-design"],
        "design-nimbly": row["nimbly-design"],
        "design-custom": row["custom-design"],
        package: row.package,
        tier: value("tier"),
        note: row.help
      };
    });
  }
  function rulesFrom(config2) {
    const rules = {};
    for (const name of ruleNames) {
      const value = config2.rules[name];
      if (value === void 0)
        throw new Error(`config.ts has no rule ${name}`);
      rules[name] = String(value);
    }
    return rules;
  }
  var packageName = {
    essential: "Essential",
    growth: "Growth",
    platform: "Platform"
  };
  var editionLabel = {
    free: "Free tools",
    starter: "Starter",
    professional: "Professional",
    enterprise: "Enterprise"
  };
  var editionRank = {
    free: 0,
    starter: 1,
    professional: 2,
    enterprise: 3
  };
  var alwaysOnTileIds = [
    "templates",
    "sections",
    "menu",
    "languages",
    "header",
    "footer",
    "setup",
    "kickoff",
    "training"
  ];
  function isAlwaysOn(id) {
    return alwaysOnTileIds.some((item) => item === id);
  }
  var startingPoints = [
    {
      id: "cms-react",
      label: "CMS React project",
      hours: 0,
      detail: "A HubSpot Projects theme. Hours come only from the items below."
    }
  ];
  var projectName = "Project";
  var groups = [
    { id: "design", label: "Design", layout: "pair" },
    { id: "site", label: "", layout: "tiles" },
    { id: "languages", label: "Languages", layout: "wide" },
    { id: "features", label: "Extra features", layout: "tiles" },
    { id: "blog", label: "Blog", layout: "tiles" },
    { id: "catalogue", label: "", layout: "tiles" },
    { id: "membership", label: "Memberships", layout: "tiles" },
    { id: "content", label: "Content", layout: "tiles" }
  ];
  var basicsTileIds = [
    "templates",
    "sections",
    "menu",
    "header",
    "footer",
    "setup",
    "kickoff",
    "training"
  ];
  var madeLineIds = { variants: "ai-variants", management: "project-management" };
  var projectBasicIds = ["kickoff", "training"];
  var onceBasicIds = ["header", "footer", "setup", "kickoff"];
  var hubName = {
    marketing: "Marketing Hub",
    service: "Service Hub",
    operations: "Operations Hub",
    sales: "Sales Hub",
    commerce: "Commerce Hub",
    crm: "Smart CRM"
  };
  var parcels = [
    {
      id: "essential",
      label: packageName.essential,
      customer: "A smaller website: up to 4 page templates, 10 sections, one language and simple menu",
      usualEdition: "starter",
      maxExtras: 0,
      items: []
    },
    {
      id: "growth",
      label: packageName.growth,
      customer: "A larger website: 5 or more page templates, more sections or languages, or an advanced menu, search, or blog.",
      usualEdition: "professional",
      maxExtras: 0,
      items: []
    },
    {
      id: "platform",
      label: packageName.platform,
      customer: "The website plus a product catalogue, and other extra features.",
      usualEdition: "professional",
      maxExtras: 0,
      items: []
    }
  ];
  var shapeChoices = parcels.map((parcel) => ({
    id: parcel.id,
    label: parcel.label,
    customer: parcel.customer,
    usualEdition: parcel.usualEdition
  }));
  function getStartingPoint(id) {
    const found = startingPoints.find((item) => item.id === id);
    if (!found)
      throw new Error(`Unknown starting point: ${id}`);
    return found;
  }
  function getParcel(id) {
    const found = parcels.find((item) => item.id === id);
    if (!found)
      throw new Error(`Unknown parcel: ${id}`);
    return found;
  }
  var rulePackages = ["growth", "platform"];
  var ruleEditions = ["professional", "enterprise"];
  var places = ["basics", "shelf", "blog", "catalogue", "membership"];
  var placeName = {
    blog: "Blog",
    catalogue: "Product catalogue"
  };
  var catalogueId = "product-catalogue";
  var designChoices = [
    {
      kind: "ai",
      id: "ai-design",
      feedbackId: "ai-feedback",
      feedbackName: "AI feedback",
      label: "AI generated",
      name: "AI generated design",
      note: "AI generates whole designs from the client's brief. The client picks one."
    },
    {
      kind: "nimbly",
      id: "nimbly-design",
      feedbackId: "nimbly-feedback",
      feedbackName: "Nimbly feedback",
      label: "Nimbly",
      name: "Nimbly design",
      note: "A designer adapts Nimbly's default templates to the client's brief."
    },
    {
      kind: "custom",
      id: "custom-design",
      feedbackId: "custom-feedback",
      feedbackName: "Custom feedback",
      label: "Custom",
      name: "Custom design",
      note: "A designer creates a fully custom design from the client's brief."
    },
    {
      kind: "none",
      id: "no-design",
      label: "None",
      name: "No design",
      note: "The client provides the design. No design hours; build hours as for Custom."
    }
  ];
  var startingDesign = designChoices.find((choice) => choice.kind === "nimbly");
  var ruleTileIds = [
    ...designChoices.flatMap((choice) => [
      choice.id,
      ...choice.feedbackId ? [choice.feedbackId] : []
    ]),
    "languages"
  ];
  var neededIds = basicsTileIds;
  var partsOf = {
    "blog-setups": ["blog-list", "blog-post", "blog-recent"],
    "product-catalogue": ["catalogue-custom", "favorite-products", "related-products"],
    membership: ["membership-groups", "membership-social", "membership-area"]
  };
  var cardPlaces = {
    "blog-setups": "blog",
    "product-catalogue": "catalogue",
    membership: "membership"
  };
  var optionalPartIds = [
    "blog-recent",
    "favorite-products",
    "related-products",
    "membership-social",
    "membership-area"
  ];
  function requiredPartsOf(id) {
    return (partsOf[id] ?? []).filter((part) => !optionalPartIds.includes(part) && part !== "catalogue-custom");
  }
  function ownerOf(id) {
    var _a2;
    return (_a2 = Object.entries(partsOf).find(([, parts]) => parts.includes(id))) == null ? void 0 : _a2[0];
  }
  function hasStatus(id) {
    return !isAlwaysOn(id) && !ruleTileIds.includes(id) && (!isPart(id) || optionalPartIds.includes(id));
  }
  function isPart(id) {
    return Object.values(partsOf).some((parts) => parts.includes(id));
  }
  function isSource(id, place) {
    return place === "catalogue" && !isPart(id);
  }
  var moduleBasedOption = "Module based";
  var ssoOption = "SSO";
  function blockingOption(id, place) {
    if (isSource(id, place))
      return { option: moduleBasedOption, part: "related-products" };
    if (id === "membership")
      return { option: ssoOption, part: "membership-social" };
    return;
  }
  function fail(row, message) {
    throw new Error(`${row.item || row.id}${row.option ? `, ${row.option}` : ""}: ${message}`);
  }
  function number$1(row, column, fallback) {
    const text = row[column];
    if (text === "")
      return fallback;
    const value = Number(text);
    if (!Number.isInteger(value) || value < 0) {
      fail(row, `${column} must be a whole number, 0 or more. It is "${text}"`);
    }
    return value;
  }
  function blank(row, columns, why) {
    for (const column of columns) {
      if (row[column] !== "")
        fail(row, `${column} must be empty: ${why}`);
    }
  }
  function needs(row, column, names) {
    const text = row[column];
    if (text === "")
      return null;
    const match = /^(\w+)(?:\s+from\s+(\d+))?$/.exec(text);
    const known = names.find((item) => item === (match == null ? void 0 : match[1]));
    if (!match || !known) {
      fail(row, `${column} must be ${names.join(" or ")}, and to start at a quantity, "from" and that number, as in ${names[0]} from 5. It is "${text}"`);
    }
    return { name: known, at: match[2] === void 0 ? null : Number(match[2]) };
  }
  function inSentence(label) {
    const word = label.split(" ")[0] ?? "";
    return /[A-Z]/.test(word.slice(1)) ? label : label.charAt(0).toLowerCase() + label.slice(1);
  }
  var withQty = (text, qty) => text.replaceAll("{qty}", String(qty));
  function packageReason(step, label, mode) {
    const text = mode ? `${mode} ${inSentence(label)}` : step.at === null ? label : `{qty} ${inSentence(label)}`;
    return (qty) => withQty(text, qty);
  }
  function editionReason(step, label, mode) {
    const tier = `Content Hub ${editionLabel[step.name]}`;
    if (mode)
      return `${mode} ${inSentence(label)} needs ${tier}`;
    return step.at === null ? `${label} needs ${tier}` : `{qty} ${inSentence(label)} need ${tier}`;
  }
  function checkNote(row) {
    for (const [, name] of row.note.matchAll(/\{(\w*)\}/g)) {
      if (name !== "build")
        fail(row, `note can hold {build}, the build hours, and nothing else in { }`);
    }
    return row.note;
  }
  function fillNote(text, build, choice) {
    return text.replaceAll("{build}", String(build[buildKind(choice)]));
  }
  function tileNote(tile, choice) {
    return fillNote(tile.summary, tile.build, choice);
  }
  function optionNotes(tile, choice) {
    var _a2;
    return ((_a2 = tile.modes) == null ? void 0 : _a2.map((mode) => mode.detail ? fillNote(mode.detail, mode.build, choice) : tileNote(tile, choice))) ?? [tileNote(tile, choice)];
  }
  var noBuild = { ai: 0, nimbly: 0, custom: 0 };
  var noDesign = { ai: 0, nimbly: 0, custom: 0 };
  var same = (hours) => ({ ai: hours, nimbly: hours, custom: hours });
  function buildRate(row) {
    return {
      ai: number$1(row, "build-ai", 0),
      nimbly: number$1(row, "build-nimbly", 0),
      custom: number$1(row, "build-custom", 0)
    };
  }
  function designRate(row) {
    return {
      ai: number$1(row, "design-ai", 0),
      nimbly: number$1(row, "design-nimbly", 0),
      custom: number$1(row, "design-custom", 0)
    };
  }
  var hourColumns = [
    "build-ai",
    "build-nimbly",
    "build-custom",
    "design-ai",
    "design-nimbly",
    "design-custom"
  ];
  function placeOf(row) {
    const place = places.find((item) => item === row.place);
    if (!place)
      fail(row, `place must be one of ${places.join(", ")}. It is "${row.place}"`);
    const basic = basicsTileIds.some((id) => id === row.id);
    const owner = cardPlaces[row.id] ? row.id : ownerOf(row.id);
    const expected = basic ? "basics" : owner ? cardPlaces[owner] ?? null : null;
    if (expected && place !== expected)
      fail(row, `place must be ${expected}. It is ${place}`);
    if (!expected && place !== "shelf" && place !== "catalogue") {
      const fixed = place === "basics" ? [...basicsTileIds] : Object.keys(cardPlaces).filter((id) => cardPlaces[id] === place).flatMap((id) => [id, ...partsOf[id] ?? []]);
      fail(row, `place cannot be ${place}: it holds ${fixed.join(", ")}`);
    }
    if (row.type !== "" && row.type !== "content" && row.type !== "project") {
      fail(row, `type must be empty (build), content or project. It is "${row.type}"`);
    }
    if (row.type === "content" && place !== "shelf") {
      fail(row, "type can be content on items of the shelf only");
    }
    if (row.type === "project" && place !== "shelf" && place !== "basics") {
      fail(row, "type can be project on items of the site basics and the shelf only");
    }
    if (place === "basics") {
      const fixed = projectBasicIds.includes(row.id) ? "project" : "";
      if (row.type !== fixed) {
        fail(row, `type is fixed in the site basics: ${fixed ? "project" : "empty (build)"}`);
      }
      if (onceBasicIds.includes(row.id) && (row.unit || row.option)) {
        fail(row, "unit and option must be empty: it is in every estimate once");
      }
    }
    return place;
  }
  function groupOf(row, place) {
    if (place === "basics")
      return "site";
    if (place === "shelf")
      return row.type === "content" ? "content" : "features";
    return place;
  }
  function bucketOf(group, type = "") {
    if (group === "design")
      return "design";
    if (type === "project")
      return "project";
    return group === "content" ? "content" : "implementation";
  }
  function statusOf(row) {
    if (isSource(row.id, row.place) && row.status === "") {
      fail(row, "status must be soon or hidden: a source of products is live with its options, and this one has none yet");
    }
    if (row.status === "")
      return {};
    if (!hasStatus(row.id)) {
      fail(row, "status can be set on items of the shelf, sources of products and parts added on their own. This one is always shown");
    }
    if (row.status === "soon")
      return { disabled: true, badge: "planned" };
    if (row.status === "hidden")
      return { hidden: true };
    fail(row, `status must be empty (live), soon or hidden. It is "${row.status}"`);
  }
  function tierMark(item, qty = item.initial) {
    const edition = item.rule.at(qty).edition;
    if (edition === "professional")
      return "Pro";
    return edition === "enterprise" ? "Ent" : void 0;
  }
  function steppedRule(steps) {
    const sorted = [...steps].sort((a, b) => a.at - b.at);
    return {
      at(qty) {
        let found = { edition: "starter", reason: "" };
        for (const step of sorted) {
          if (qty >= step.at)
            found = { edition: step.name, reason: withQty(step.reason, qty) };
        }
        return found;
      }
    };
  }
  var designInputUnit = "build and design hours";
  var designInputId = (id) => `${id}-design`;
  function designInputTile(item, code) {
    return {
      ...item,
      id: designInputId(item.id),
      code,
      designInput: void 0,
      designOf: item.id,
      summary: "",
      bucket: "design",
      initial: 0,
      rule: steppedRule([]),
      badge: void 0
    };
  }
  var templateCounts = {
    "blog-list": { id: "blog-list-count", unit: "templates" },
    "blog-post": { id: "blog-post-count", unit: "templates" },
    "blog-recent": { id: "blog-recent-count", unit: "versions" }
  };
  function countTile(item, id, unit, code) {
    return {
      id,
      place: item.place,
      code,
      label: item.label,
      group: item.group,
      summary: "",
      build: noBuild,
      includedInBase: 0,
      unit,
      min: 1,
      max: 100,
      initial: 1,
      step: 1,
      stepped: true,
      counts: item.id,
      rule: steppedRule([]),
      bucket: item.bucket,
      design: noDesign
    };
  }
  function plainTile(row, code, rules) {
    if (!row.item)
      fail(row, "item is empty");
    const place = placeOf(row);
    const group = groupOf(row, place);
    const withDesign2 = row.unit === designInputUnit;
    const unit = withDesign2 ? "hours" : row.unit || void 0;
    const hourInput = unit === "hours";
    const min = hourInput ? 0 : 1;
    const max = number$1(row, "max", unit ? Number.NaN : 1);
    const initial = number$1(row, "start", min);
    if (Number.isNaN(max))
      fail(row, "max is empty. An item with a unit needs its highest quantity");
    if (!unit && (max !== 1 || initial !== 1)) {
      fail(row, "start and max need a unit, such as templates or hours");
    }
    if (min > max)
      fail(row, `max ${max} is less than ${min}`);
    if (initial < min || initial > max)
      fail(row, `start ${initial} is outside ${min} to ${max}`);
    if (hourInput)
      blank(row, hourColumns, "its hours are entered in the estimate");
    if (withDesign2 && row.type !== "") {
      fail(row, "type must be empty: build and design hours are build hours and design hours");
    }
    const source = isSource(row.id, place);
    const label = source ? `${placeName.catalogue} (${row.item})` : row.item;
    const pack = needs(row, "package", rulePackages);
    if (pack) {
      rules.push({
        tileId: row.id,
        at: pack.at ?? min,
        exact: false,
        package: pack.name,
        reason: packageReason(pack, label, "")
      });
    }
    const tier = needs(row, "tier", ruleEditions);
    const rule2 = steppedRule(tier ? [{ name: tier.name, at: tier.at ?? min, reason: editionReason(tier, label, "") }] : []);
    return {
      id: row.id,
      place,
      ...source ? { source: row.item } : {},
      code,
      label,
      group,
      summary: checkNote(row),
      build: hourInput ? same(1) : buildRate(row),
      includedInBase: 0,
      ...unit ? { unit } : {},
      min,
      max,
      initial,
      step: 1,
      stepped: !!unit && !hourInput,
      ...hourInput ? { hourInput: true } : {},
      ...withDesign2 ? { designInput: designInputId(row.id) } : {},
      ...statusOf(row),
      rule: rule2,
      bucket: bucketOf(group, row.type),
      design: designRate(row)
    };
  }
  function modeTile(rows, entry, rules) {
    var _a2;
    const first = rows[0];
    const written = (column) => {
      var _a3;
      return ((_a3 = rows.find((row) => row[column] !== "")) == null ? void 0 : _a3[column]) ?? "";
    };
    const shared = (column) => {
      const value = written(column);
      const other = rows.find((row) => row[column] !== "" && row[column] !== value);
      if (other)
        fail(other, `${column} must be the same on every option of the item, or empty`);
      return value;
    };
    const task = {
      ...first,
      item: shared("item"),
      place: shared("place"),
      type: shared("type"),
      note: first.note
    };
    if (!task.item)
      fail(first, "item is empty");
    const place = placeOf(task);
    const group = groupOf(task, place);
    const isCatalogue = isSource(first.id, place);
    const itemLabel = isCatalogue ? `${placeName.catalogue} (${task.item})` : task.item;
    const names = /* @__PURE__ */ new Set();
    let starts = "";
    for (const row of rows) {
      if (!row.option)
        fail(row, "every row of an item with options needs an option");
      if (names.has(row.option))
        fail(row, "two rows of the item have this option");
      if (row.option.includes("|"))
        fail(row, 'an option name cannot have "|"');
      names.add(row.option);
      if (!["", "soon", "hidden"].includes(row.status)) {
        fail(row, `status must be empty (live), soon or hidden. It is "${row.status}"`);
      }
      if (row.start !== "") {
        if (row.start !== "1" || starts)
          fail(row, "start is 1 on the option an item starts with, and empty on the others");
        starts = row.option;
      }
    }
    const shown = rows.filter((row) => row.status !== "hidden");
    const live = shown.filter((row) => row.status === "");
    if (!hasStatus(first.id) && live.length === 0) {
      fail(first, "at least one option must be live: the item is always shown");
    }
    const itemStatus = shown.length === 0 ? { hidden: true } : live.length === 0 ? { disabled: true, badge: "planned" } : {};
    let initial = shown.findIndex((row) => row.option === starts && row.status === "") + 1;
    if (!initial)
      initial = Math.max(1, shown.findIndex((row) => row.status === "") + 1);
    const tiers = [];
    const modes = shown.map((row, index) => {
      blank(row, ["max"], "an option has no quantity");
      if (row.unit !== "" && row.unit !== "hours")
        fail(row, "an option's unit is empty, or hours when its hours are entered");
      const at = index + 1;
      const [groupName2, label] = row.option.includes(": ") ? row.option.split(": ", 2) : [void 0, row.option];
      const pack = needs(row, "package", rulePackages);
      const tier = needs(row, "tier", ruleEditions);
      if ((pack == null ? void 0 : pack.at) != null || (tier == null ? void 0 : tier.at) != null) {
        fail(row, `an option's package and tier have no "from"`);
      }
      const named = (column) => shown.some((other) => other[column] !== row[column]) ? label : "";
      if (pack) {
        rules.push({
          tileId: row.id,
          at,
          exact: true,
          package: pack.name,
          reason: packageReason(pack, itemLabel, named("package"))
        });
      }
      tiers.push(tier ? { edition: tier.name, reason: editionReason(tier, itemLabel, named("tier")) } : { edition: "starter", reason: "" });
      const detail = checkNote(row);
      const value = entry.options.indexOf(row.option) + 1;
      return {
        label,
        build: row.unit === "hours" ? noBuild : buildRate(row),
        ...detail ? { detail } : {},
        ...groupName2 ? { group: groupName2 } : {},
        ...row.unit === "hours" ? { customHours: true } : {},
        ...row.status === "soon" ? { disabled: true } : {},
        value,
        design: designRate(row)
      };
    });
    const level = (qty) => Math.min(modes.length, Math.max(1, Math.round(qty))) - 1;
    const rule2 = {
      at: (qty) => tiers[level(qty)] ?? { edition: "starter", reason: "" }
    };
    return {
      id: first.id,
      place,
      ...isCatalogue ? { source: task.item } : {},
      code: entry.code,
      label: itemLabel,
      group,
      summary: ((_a2 = modes[0]) == null ? void 0 : _a2.detail) ?? "",
      build: noBuild,
      includedInBase: 0,
      min: 1,
      max: Math.max(1, modes.length),
      initial,
      step: 1,
      stepped: false,
      ...itemStatus,
      modes,
      rule: rule2,
      bucket: bucketOf(group, task.type),
      design: noDesign
    };
  }
  function rule(rules, name) {
    const text = rules[name];
    const value = Number(text);
    if (text === "" || !Number.isInteger(value) || value < 0) {
      throw new Error(`Rule ${name} must be a whole number, 0 or more. It is "${text}"`);
    }
    return value;
  }
  function discountRules(rules) {
    const bands = [];
    const steps = [
      { from: null, percent: "ai-discount-percent" },
      { from: "ai-discount-band-2-from", percent: "ai-discount-band-2-percent" },
      { from: "ai-discount-band-3-from", percent: "ai-discount-band-3-percent" }
    ];
    for (const step of steps) {
      const before = bands.at(-1);
      const from = step.from ? rule(rules, step.from) : 0;
      if (step.from && before && from <= before.from) {
        const after = before.from === 0 ? "above 0" : "past the band before";
        throw new Error(`Rule ${step.from} must be more than ${before.from}: ${after}. It is ${from}`);
      }
      const percent = rule(rules, step.percent);
      const least = (before == null ? void 0 : before.percent) ?? 0;
      if (percent < least || percent > 100) {
        throw new Error(`Rule ${step.percent} must be ${least} to 100: at least the band before. It is ${percent}`);
      }
      bands.push({ from, percent });
    }
    return bands;
  }
  function roundsTile(id, code, label, unit, included, max, each, summary) {
    if (included < 1 || included > max) {
      throw new Error(`${label}: ${included} ${unit} included must be 1 to ${max}`);
    }
    return {
      id,
      place: "design",
      code,
      label,
      group: "design",
      summary,
      build: same(each),
      includedInBase: included,
      unit,
      min: included,
      max,
      initial: included,
      step: 1,
      stepped: true,
      rule: steppedRule([]),
      bucket: "design",
      design: noDesign
    };
  }
  function choiceTile(id, code, label, summary) {
    return {
      id,
      place: "design",
      code,
      label,
      group: "design",
      summary,
      build: noBuild,
      includedInBase: 0,
      min: 1,
      max: 1,
      initial: 1,
      step: 1,
      stepped: false,
      rule: steppedRule([]),
      bucket: "design",
      design: noDesign
    };
  }
  var roundsNote = (included, each) => `${included} included, then ${each}h each`;
  function rulePackage(rules, name) {
    const text = rules[name].trim();
    if (text === "")
      return null;
    const found = rulePackages.find((item) => item === text);
    if (!found)
      throw new Error(`Rule ${name} must be growth, platform or empty. It is "${text}"`);
    return found;
  }
  function ruleTiles(rules, codeOf, packages) {
    const variants = rule(rules, "ai-variants-included");
    const included = rule(rules, "languages-included");
    const second = rule(rules, "languages-second");
    const each = rule(rules, "languages-each");
    const languagesMax = rule(rules, "languages-max");
    const growthFrom = rule(rules, "languages-growth-from");
    const professionalFrom = rule(rules, "languages-professional-from");
    if (included < 1 || included > languagesMax) {
      throw new Error(`Languages: ${included} included must be 1 to ${languagesMax}`);
    }
    packages.push({
      tileId: "languages",
      at: growthFrom,
      exact: false,
      package: "growth",
      reason: (qty) => `${qty} languages`
    });
    const languageRule = steppedRule([
      {
        name: "professional",
        at: professionalFrom,
        reason: "{qty} languages need Content Hub Professional"
      }
    ]);
    const designs = designChoices.flatMap((choice) => {
      const needs2 = rulePackage(rules, `${choice.kind}-package`);
      if (needs2) {
        packages.push({
          tileId: choice.id,
          at: 1,
          exact: false,
          package: needs2,
          reason: () => choice.name
        });
      }
      const design = choice.kind === "ai" ? roundsTile(choice.id, codeOf(choice.id), choice.name, "variants", variants, rule(rules, "ai-variants-max"), 0, choice.note) : choiceTile(choice.id, codeOf(choice.id), choice.name, choice.note);
      if (choice.kind === "none" || !choice.feedbackId)
        return [design];
      const rounds = rule(rules, `${choice.kind}-feedback-included`);
      const each2 = rule(rules, `${choice.kind}-feedback-each`);
      const feedback = roundsTile(choice.feedbackId, codeOf(choice.feedbackId), choice.feedbackName ?? `${choice.label} feedback`, "rounds", rounds, rule(rules, `${choice.kind}-feedback-max`), each2, roundsNote(rounds, each2));
      return [design, feedback];
    });
    return [
      ...designs,
      {
        id: "languages",
        place: "basics",
        code: codeOf("languages"),
        label: "Languages",
        group: "languages",
        summary: `${included === 1 ? "One included, 2nd" : `${included} included, the next`} is ${second}h, then ${each}h each`,
        build: same(each),
        includedInBase: included,
        firstUnitHours: second,
        unit: "languages",
        min: 1,
        max: languagesMax,
        initial: 1,
        step: 1,
        stepped: true,
        rule: languageRule,
        bucket: "implementation",
        design: noDesign
      }
    ];
  }
  function pageRule(rules) {
    const max = rule(rules, "pages-max");
    const initial = rule(rules, "pages-start");
    const from = rule(rules, "pages-professional-from");
    if (initial < 1 || initial > max)
      throw new Error(`Rule pages-start ${initial} is outside 1 to ${max}`);
    if (from <= initial || from > max) {
      throw new Error(`Rule pages-professional-from ${from} must be ${initial + 1} to ${max}: above pages-start, up to pages-max`);
    }
    return { min: 1, max, initial, steps: [{ edition: "professional", at: from }] };
  }
  function buildCatalog(rows, rules, codes) {
    var _a2, _b;
    const byId = /* @__PURE__ */ new Map();
    for (const row of rows) {
      if (!row.id)
        throw new Error("A row has no id");
      if (ruleTileIds.includes(row.id)) {
        throw new Error(`${row.id} cannot be an id: it is made from the rules`);
      }
      const list2 = byId.get(row.id);
      if (list2)
        list2.push(row);
      else
        byId.set(row.id, [row]);
    }
    const linked = rows.filter((row) => !basicsTileIds.some((id) => id === row.id));
    const merged = withCodes(codes, [
      ...linked.flatMap((row) => {
        var _a3;
        return [
          { id: row.id, option: row.option },
          ...row.unit === designInputUnit ? [{ id: designInputId(row.id), option: "" }] : [],
          ...templateCounts[row.id] ? [{ id: ((_a3 = templateCounts[row.id]) == null ? void 0 : _a3.id) ?? "", option: "" }] : []
        ];
      }),
      ...ruleTileIds.map((id) => ({ id, option: "" })),
      ...rows.filter((row) => basicsTileIds.some((id) => id === row.id)).map((row) => ({ id: row.id, option: row.option }))
    ]);
    const entryOf = new Map(merged.map((entry) => [entry.id, entry]));
    const codeOf = (id) => {
      var _a3;
      return ((_a3 = entryOf.get(id)) == null ? void 0 : _a3.code) ?? 0;
    };
    const packageRules2 = [];
    const list = ruleTiles(rules, codeOf, packageRules2);
    for (const [id, own] of byId) {
      const first = own[0];
      if (own.length > 1 && own.some((row) => !row.option)) {
        fail(first, `${id} has ${own.length} rows. An item has one row, or one for each option`);
      }
      const entry = entryOf.get(id);
      const item = first.option ? modeTile(own, entry, packageRules2) : plainTile(first, entry.code, packageRules2);
      list.push(item);
      if (item.designInput) {
        if (byId.has(item.designInput)) {
          fail(first, `${item.designInput} cannot be an id: it holds ${id}'s design hours`);
        }
        list.push(designInputTile(item, codeOf(item.designInput)));
      }
      const count = templateCounts[id];
      if (count) {
        if (byId.has(count.id))
          fail(first, `${count.id} cannot be an id: it holds how many ${id} there are`);
        item.countedBy = count.id;
        list.push(countTile(item, count.id, count.unit, codeOf(count.id)));
      }
    }
    const tileById = new Map(list.map((item) => [item.id, item]));
    for (const item of list) {
      const owner = item.counts ? ownerOf(item.counts) : void 0;
      const most = owner ? (_a2 = tileById.get(owner)) == null ? void 0 : _a2.max : void 0;
      if (most !== void 0)
        item.max = most;
    }
    const byCode = /* @__PURE__ */ new Map();
    for (const item of list) {
      const taken = byCode.get(item.code);
      if (taken)
        throw new Error(`${item.label} and ${taken.label} have the same code, ${item.code}`);
      byCode.set(item.code, item);
      for (const name of designKinds.map((kind) => `${kind}-${item.id}`)) {
        if (tileById.has(name))
          throw new Error(`${item.id} cannot be an id: ${name} is one already`);
      }
    }
    for (const id of neededIds) {
      if (!tileById.has(id))
        throw new Error(`The table has no ${id} row. The page is built around it`);
    }
    for (const [id, parts] of Object.entries(partsOf)) {
      if (!tileById.has(id))
        continue;
      for (const part of parts) {
        if (!tileById.has(part))
          throw new Error(`The table has ${id} and not its part, ${part}`);
      }
    }
    for (const [id, own] of byId) {
      const first = own[0];
      const blocking = blockingOption(id, first.place);
      if (blocking && first.option && !own.some((row) => row.option === blocking.option)) {
        const part = ((_b = tileById.get(blocking.part)) == null ? void 0 : _b.label) ?? blocking.part;
        throw new Error(`${first.item || id}: one option must be called ${blocking.option}: by that name, it blocks ${part}`);
      }
    }
    if (tileById.has("variants"))
      throw new Error("variants cannot be an id");
    for (const id of Object.values(madeLineIds)) {
      const item = tileById.get(id);
      if (item)
        throw new Error(`${item.label}: ${id} cannot be an id: it is a line the estimate makes`);
    }
    const ruleCode = (item) => {
      var _a3;
      return ((_a3 = tileById.get(item.tileId)) == null ? void 0 : _a3.code) ?? 0;
    };
    packageRules2.sort((a, b) => ruleCode(a) - ruleCode(b) || a.at - b.at);
    return {
      tiles: list,
      byId: tileById,
      byCode,
      packageRules: packageRules2,
      pages: pageRule(rules),
      variantPercent: rule(rules, "ai-variant-percent"),
      aiDiscountBands: discountRules(rules),
      managementPercent: rule(rules, "pm-percent"),
      clientDesignPercent: rule(rules, "pm-none-design-percent"),
      codes: merged
    };
  }
  function buildCatalogFrom(hoursText2, from) {
    return buildCatalog(rowsFrom(parseHours(hoursText2), from), rulesFrom(from), from.linkCodes);
  }
  var active = buildCatalogFrom(liveHoursText, config);
  var tiles = active.tiles;
  var packageRules = active.packageRules;
  var starterPageCap = (((_a = active.pages.steps[0]) == null ? void 0 : _a.at) ?? 1) - 1;
  var defaultWebsitePages = active.pages.initial;
  function getTile(id) {
    const found = active.byId.get(id);
    if (!found)
      throw new Error(`Unknown tile: ${id}`);
    return found;
  }
  function hasTile(id) {
    return active.byId.has(id);
  }
  function shelfTiles() {
    return tiles.filter((item) => item.id === catalogueId ? catalogueSources().length > 0 : !item.hidden && !item.designOf && (item.place === "shelf" || cardPlaces[item.id] !== void 0));
  }
  function isReady(item) {
    return item.id === catalogueId ? catalogueSources().some((source) => !source.disabled) : !item.disabled && !item.hidden;
  }
  function sourceTiles() {
    return tiles.filter((item) => item.source !== void 0).sort((a, b) => Number(b.id === catalogueId) - Number(a.id === catalogueId));
  }
  function shelfSource() {
    return sourceTiles().find((item) => !item.disabled && !item.hidden);
  }
  function catalogueSources() {
    return sourceTiles().filter((item) => !item.hidden);
  }
  function tileByCode(code) {
    return active.byCode.get(code);
  }
  function tilesInGroup(group) {
    return tiles.filter((item) => item.group === group);
  }
  function pageLimits() {
    return active.pages;
  }
  function pageEdition(count) {
    let found = null;
    for (const step of active.pages.steps) {
      if (count < step.at)
        continue;
      found = {
        edition: step.edition,
        reason: `${step.at - 1}+ website pages need Content Hub ${editionLabel[step.edition]}`
      };
    }
    return found;
  }
  function modeAt(item, qty) {
    if (!item.modes || item.modes.length === 0)
      return;
    return item.modes[Math.min(item.modes.length, Math.max(1, Math.round(qty))) - 1];
  }
  function tileMode(item, qty) {
    return modeAt(item, qty);
  }
  function tileHours(item, qty, choice) {
    var _a2;
    if (item.disabled || item.hidden)
      return 0;
    const kind = buildKind(choice);
    if (item.modes && item.modes.length > 0)
      return ((_a2 = modeAt(item, qty)) == null ? void 0 : _a2.build[kind]) ?? 0;
    const rate = item.build[kind];
    if (!item.unit)
      return rate;
    const units = Math.max(0, qty - item.includedInBase);
    if (units > 0 && item.firstUnitHours !== void 0) {
      return item.firstUnitHours + rate * (units - 1);
    }
    return rate * units;
  }
  function modeLabel(item, qty) {
    var _a2;
    return (_a2 = modeAt(item, qty)) == null ? void 0 : _a2.label;
  }
  function managementPercent() {
    return active.managementPercent;
  }
  function clientDesignPercent() {
    return active.clientDesignPercent;
  }
  function aiDiscountBands() {
    return active.aiDiscountBands;
  }
  function aiVariantHours(baseHours) {
    return Math.ceil(baseHours * active.variantPercent / 100);
  }
  function designParts(kind, amountOf2) {
    const parts = [];
    for (const group of groups) {
      for (const item of tilesInGroup(group.id)) {
        if (item.hidden || item.disabled)
          continue;
        const amount = amountOf2(item);
        if (!amount)
          continue;
        const id = `${kind}-${item.id}`;
        const label = item.label;
        let part;
        const times = amount.times ?? 1;
        const counted = times > 1 && amount.unit ? { unit: amount.unit } : {};
        if (item.modes && item.modes.length > 0) {
          const mode = modeAt(item, amount.qty);
          const rate = (mode == null ? void 0 : mode.design[kind]) ?? 0;
          part = {
            id,
            item: item.id,
            label,
            qty: times,
            ...counted,
            ...mode ? { mode: mode.label } : {},
            hours: rate * times
          };
        } else if (item.stepped) {
          part = {
            id,
            item: item.id,
            label,
            qty: amount.qty,
            ...item.unit ? { unit: item.unit } : {},
            hours: item.design[kind] * amount.qty
          };
        } else {
          part = {
            id,
            item: item.id,
            label,
            qty: times,
            ...counted,
            hours: item.design[kind] * times
          };
        }
        if (part.hours > 0)
          parts.push(part);
      }
    }
    return parts;
  }
  var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  var checkBits = 6;
  function pushGamma(bits, value) {
    const binary = Math.max(1, Math.round(value)).toString(2);
    for (let index = 1; index < binary.length; index += 1)
      bits.push(0);
    for (const digit of binary)
      bits.push(digit === "1" ? 1 : 0);
  }
  function check(bits) {
    let crc = 0;
    for (const bit of bits) {
      const top = crc >> 5 & 1 ^ bit;
      crc = crc << 1 & 63;
      if (top)
        crc ^= 3;
    }
    return crc;
  }
  function packLink(input) {
    var _a2;
    const bits = [input.over ? 1 : 0, input.design >> 1 & 1, input.design & 1];
    for (const value of input.fixed)
      pushGamma(bits, value);
    const entries = [...input.entries].filter(([code]) => Number.isInteger(code) && code >= 1).sort((a, b) => a[0] - b[0]);
    const covered = [0];
    const highest = ((_a2 = entries.at(-1)) == null ? void 0 : _a2[0]) ?? 0;
    pushGamma(covered, highest + 1);
    const inSet = new Set(entries.map(([code]) => code));
    for (let code = 1; code <= highest; code += 1)
      covered.push(inSet.has(code) ? 1 : 0);
    const steps = [1];
    pushGamma(steps, entries.length + 1);
    let last = 0;
    for (const [code] of entries) {
      pushGamma(steps, code - last);
      last = code;
    }
    bits.push(...steps.length < covered.length ? steps : covered);
    for (const [, value] of entries)
      pushGamma(bits, value);
    while ((bits.length + checkBits) % 6 !== 0)
      bits.push(0);
    const crc = check(bits);
    const all = [
      ...Array.from({ length: checkBits }, (_, index) => crc >> 5 - index & 1),
      ...bits
    ];
    let out = "";
    for (let index = 0; index < all.length; index += 6) {
      let value = 0;
      for (let bit = 0; bit < 6; bit += 1)
        value = value << 1 | (all[index + bit] ?? 0);
      out += alphabet[value];
    }
    return out;
  }
  function unpackLink(text, fixedCount2) {
    const all = [];
    for (const char of text) {
      const value = alphabet.indexOf(char);
      if (value === -1)
        return null;
      for (let bit = 5; bit >= 0; bit -= 1)
        all.push(value >> bit & 1);
    }
    if (all.length < 12)
      return null;
    let crc = 0;
    for (let index = 0; index < checkBits; index += 1)
      crc = crc << 1 | (all[index] ?? 0);
    const bits = all.slice(checkBits);
    if (check(bits) !== crc)
      return null;
    let at = 0;
    const read = () => at < bits.length ? bits[at++] : null;
    const readGamma = () => {
      let zeros = 0;
      for (; ; ) {
        const bit = read();
        if (bit === null || zeros > 40)
          return null;
        if (bit === 1)
          break;
        zeros += 1;
      }
      let value = 1;
      for (let index = 0; index < zeros; index += 1) {
        const bit = read();
        if (bit === null)
          return null;
        value = value * 2 + bit;
      }
      return value;
    };
    const over = read();
    const high = read();
    const low = read();
    if (over === null || high === null || low === null)
      return null;
    const design = high << 1 | low;
    const count = fixedCount2(design);
    if (count < 0)
      return null;
    const fixed = [];
    for (let index = 0; index < count; index += 1) {
      const value = readGamma();
      if (value === null)
        return null;
      fixed.push(value);
    }
    const layout = read();
    if (layout === null)
      return null;
    const codes = [];
    if (layout === 0) {
      const highest = readGamma();
      if (highest === null)
        return null;
      for (let code = 1; code < highest; code += 1) {
        const bit = read();
        if (bit === null)
          return null;
        if (bit === 1)
          codes.push(code);
      }
    } else {
      const items = readGamma();
      if (items === null || items - 1 > bits.length)
        return null;
      let last = 0;
      for (let index = 0; index < items - 1; index += 1) {
        const step = readGamma();
        if (step === null)
          return null;
        last += step;
        codes.push(last);
      }
    }
    const entries = [];
    for (const code of codes) {
      const value = readGamma();
      if (value === null)
        return null;
      entries.push([code, value]);
    }
    if (bits.length - at >= 6 || bits.slice(at).some((bit) => bit === 1))
      return null;
    return { over: over === 1, design, fixed, entries };
  }
  function codeIn(text) {
    const trimmed = text.trim();
    const hash = trimmed.lastIndexOf("#");
    return hash === -1 ? trimmed : trimmed.slice(hash + 1);
  }
  function discountShare(hours, bands = aiDiscountBands()) {
    let share = 0;
    bands.forEach((band, index) => {
      var _a2;
      const end = ((_a2 = bands[index + 1]) == null ? void 0 : _a2.from) ?? Number.POSITIVE_INFINITY;
      share += Math.max(0, Math.min(hours, end) - band.from) * band.percent;
    });
    return share;
  }
  function aiDiscount(hours, bands = aiDiscountBands()) {
    const share = discountShare(hours, bands);
    const off = Math.floor(share / 100);
    return off > 0 ? { percent: Math.max(1, Math.floor(share / hours)), hours: off } : null;
  }
  function discountOf(selection, hours) {
    return choiceOf(selection) === "ai" ? aiDiscount(hours) : null;
  }
  function managementHours(base, percent) {
    return Math.ceil(base * percent / 100);
  }
  function clientDesignHours(customDesign, share) {
    return Math.ceil(customDesign * share / 100);
  }
  function roundHours(value) {
    return Math.round(value * 100) / 100;
  }
  function formatHours(hours) {
    return roundHours(hours).toFixed(2).replace(/\.?0+$/, "");
  }
  function clampQuantity(qty, min, max) {
    const rounded = Math.round(qty);
    if (!Number.isFinite(rounded))
      return min;
    return Math.min(max, Math.max(min, rounded));
  }
  var feedbackIds = designChoices.flatMap((choice) => choice.feedbackId ? [choice.feedbackId] : []);
  var designIds = (choice) => [
    choice.id,
    ...choice.feedbackId ? [choice.feedbackId] : []
  ];
  function amountOf(selection) {
    return (item) => {
      const qty = selection.tiles[item.id];
      if (qty === void 0)
        return;
      return { qty, times: timesOf(selection, item), unit: countUnit(item) };
    };
  }
  function timesOf(selection, item) {
    return item.countedBy ? selection.tiles[item.countedBy] ?? 1 : 1;
  }
  function countUnit(item) {
    return item.countedBy ? getTile(item.countedBy).unit : void 0;
  }
  function designOf(selection) {
    return designChoices.find((choice) => selection.tiles[choice.id] !== void 0) ?? startingDesign;
  }
  function choiceOf(selection) {
    return designOf(selection).kind;
  }
  function hoursFor(item, qty, selection) {
    if (item.group === "design")
      return 0;
    return tileHours(item, qty, choiceOf(selection));
  }
  function sourceIn(chosen) {
    var _a2;
    return (_a2 = sourceTiles().find((item) => chosen[item.id] !== void 0)) == null ? void 0 : _a2.id;
  }
  function isIn(chosen, id) {
    return id === catalogueId ? sourceIn(chosen) !== void 0 : chosen[id] !== void 0;
  }
  function isModuleBased(chosen) {
    const source = sourceIn(chosen);
    return source !== void 0 && modeLabel(getTile(source), chosen[source] ?? 0) === moduleBasedOption;
  }
  function customLevel(source) {
    return (getTile(source).modes ?? []).findIndex((mode) => mode.customHours) + 1;
  }
  var optionName = (mode) => mode ? mode.group ? `${mode.group}: ${mode.label}` : mode.label : "";
  var catalogueParts = ["catalogue-custom", "favorite-products", "related-products"];
  function isSso(chosen) {
    const level = chosen.membership;
    return level !== void 0 && hasTile("membership") ? modeLabel(getTile("membership"), level) === ssoOption : false;
  }
  function isBlocked(chosen, id) {
    if (id === "related-products")
      return isModuleBased(chosen);
    if (id === "membership-social")
      return isSso(chosen);
    return false;
  }
  function normalize(selection) {
    var _a2, _b, _c;
    const next = {};
    for (const [id, qty] of Object.entries(selection.tiles)) {
      if (!Number.isFinite(qty))
        continue;
      let piece;
      try {
        piece = getTile(id);
      } catch {
        continue;
      }
      if (piece.disabled || piece.hidden)
        continue;
      let level = clampQuantity(qty, piece.min, piece.max);
      if ((_b = (_a2 = piece.modes) == null ? void 0 : _a2[level - 1]) == null ? void 0 : _b.disabled)
        level = piece.initial;
      next[id] = level;
    }
    for (const [owner, parts] of Object.entries(partsOf)) {
      if (owner === catalogueId)
        continue;
      if (next[owner] === void 0)
        for (const id of parts)
          delete next[id];
      else {
        for (const id of requiredPartsOf(owner))
          next[id] ?? (next[id] = getTile(id).initial);
        for (const id of parts)
          if (isBlocked(next, id))
            delete next[id];
      }
    }
    for (const item of tiles) {
      if (!item.counts || next[item.id] === void 0)
        continue;
      const owner = ownerOf(item.counts);
      const most = owner ? next[owner] ?? 0 : 0;
      const qty = Math.min(most, next[item.id] ?? 1);
      if (next[item.counts] === void 0 || qty <= 1)
        delete next[item.id];
      else
        next[item.id] = qty;
    }
    const design = designOf({ ...selection, tiles: next });
    for (const choice of designChoices) {
      if (choice !== design)
        for (const id of designIds(choice))
          delete next[id];
    }
    for (const id of designIds(design))
      next[id] ?? (next[id] = getTile(id).initial);
    for (const item of tiles) {
      if (!item.designInput)
        continue;
      if (next[item.id] === void 0)
        delete next[item.designInput];
      else
        next[_c = item.designInput] ?? (next[_c] = 0);
    }
    const source = sourceIn(next);
    for (const item of sourceTiles())
      if (item.id !== source)
        delete next[item.id];
    if (source === void 0)
      for (const id of catalogueParts)
        delete next[id];
    else {
      if (next[source] !== customLevel(source))
        delete next["catalogue-custom"];
      else
        next["catalogue-custom"] ?? (next["catalogue-custom"] = getTile("catalogue-custom").initial);
      for (const id of catalogueParts)
        if (isBlocked(next, id))
          delete next[id];
    }
    for (const id of alwaysOnTileIds) {
      if (next[id] === void 0)
        next[id] = getTile(id).initial;
    }
    const pages = clampQuantity(selection.websitePages ?? defaultWebsitePages, pageLimits().min, pageLimits().max);
    return {
      startingPoint: selection.startingPoint,
      websitePages: pages > starterPageCap ? starterPageCap + 1 : Math.min(defaultWebsitePages, starterPageCap),
      tiles: next
    };
  }
  function setSource(selection, sourceId) {
    let source = getTile(sourceId);
    if (source.disabled || source.hidden) {
      const first = shelfSource();
      if (sourceId !== catalogueId || !first)
        return selection;
      source = first;
    }
    const next = { ...selection.tiles };
    const before = sourceIn(next);
    let level = next[source.id] ?? source.initial;
    if (before !== void 0 && before !== source.id) {
      const name = optionName(tileMode(getTile(before), next[before] ?? 0));
      const same2 = (source.modes ?? []).findIndex((mode) => !mode.disabled && optionName(mode) === name);
      if (same2 !== -1)
        level = same2 + 1;
      delete next[before];
    }
    next[source.id] = level;
    return normalize({ ...selection, tiles: next });
  }
  function setTile(selection, tileId, on) {
    const piece = getTile(tileId);
    if (piece.source !== void 0) {
      return setSource(selection, tileId);
    }
    if (piece.disabled || piece.hidden)
      return selection;
    const owner = ownerOf(tileId);
    if (owner !== void 0 && !isIn(selection.tiles, owner))
      return selection;
    if (isBlocked(selection.tiles, tileId))
      return selection;
    const next = { ...selection.tiles };
    {
      next[tileId] = piece.initial;
      if (designChoices.some((choice) => choice.id === tileId)) {
        for (const choice of designChoices) {
          if (choice.id !== tileId)
            for (const id of designIds(choice))
              delete next[id];
        }
      }
      return normalize({ ...selection, tiles: next });
    }
  }
  function withDesign(selection, designId) {
    return designOf(selection).id === designId ? selection : setTile(selection, designId);
  }
  function selectionForShape(_shape, websitePages = defaultWebsitePages) {
    return normalize({
      startingPoint: "cms-react",
      websitePages,
      tiles: Object.fromEntries([...alwaysOnTileIds, ...designIds(startingDesign)].map((id) => [id, getTile(id).initial]))
    });
  }
  var packageRank = { essential: 0, growth: 1, platform: 2 };
  function raisePackage(current, next) {
    return packageRank[next] > packageRank[current] ? next : current;
  }
  function matchedRules(selection) {
    return packageRules.filter((rule2) => {
      const qty = selection.tiles[rule2.tileId];
      if (qty === void 0)
        return false;
      return rule2.exact ? qty === rule2.at : qty >= rule2.at;
    });
  }
  function packageFor(selection) {
    return matchedRules(selection).reduce((pack, rule2) => raisePackage(pack, rule2.package), "essential");
  }
  function packageReasonsFor(selection) {
    const pack = packageFor(selection);
    return matchedRules(selection).filter((rule2) => rule2.package === pack).map((rule2) => `${rule2.reason(selection.tiles[rule2.tileId] ?? 0)} → ${getParcel(pack).label}`);
  }
  var aiVariantsLineId = madeLineIds.variants;
  var managementLineId = madeLineIds.management;
  function price(selection) {
    const parcel = getParcel(packageFor(selection));
    const extraTileIds = [];
    const lines = [];
    let parcelOpen = 0;
    let listOpen = 0;
    let side = 0;
    for (const group of groups) {
      for (const item of tilesInGroup(group.id)) {
        const qty = selection.tiles[item.id];
        if (qty === void 0 || item.group === "design" || item.designOf || item.counts)
          continue;
        const times = timesOf(selection, item);
        const open = hoursFor(item, qty, selection) * times;
        listOpen += open;
        const isContent = item.bucket === "content";
        if (isContent)
          side += open;
        else
          parcelOpen += open;
        const mode = modeLabel(item, qty);
        lines.push({
          id: item.id,
          item: item.designOf ?? item.id,
          label: item.label,
          qty: times > 1 ? times : qty,
          ...item.stepped && item.includedInBase > 0 ? { included: item.includedInBase } : {},
          ...item.unit ? { unit: item.unit } : times > 1 ? { unit: countUnit(item) } : {},
          ...mode ? { mode } : {},
          openHours: roundHours(open),
          billedHours: roundHours(open),
          extra: false,
          bucket: item.bucket
        });
      }
    }
    const pushFeedback = (id) => {
      const qty = selection.tiles[id];
      if (qty === void 0)
        return;
      const rounds = getTile(id);
      const extra = Math.max(0, qty - rounds.includedInBase);
      const hours2 = extra * rounds.build.custom;
      listOpen += hours2;
      parcelOpen += hours2;
      lines.push({
        id,
        label: "Feedback",
        qty,
        included: rounds.includedInBase,
        unit: "rounds",
        openHours: hours2,
        billedHours: hours2,
        extra: false,
        bucket: "design"
      });
    };
    const choice = choiceOf(selection);
    const parts = choice === "none" ? [] : designParts(choice, amountOf(selection));
    const entered = tiles.flatMap((item) => {
      const qty = selection.tiles[item.id];
      if (!item.designOf || qty === void 0)
        return [];
      return [{ id: item.id, item: item.designOf, label: item.label, qty, hours: qty }];
    });
    const place = new Map(tiles.map((item, index) => [item.id, index]));
    const designLines = [...parts, ...entered].sort((a, b) => (place.get(a.item) ?? 0) - (place.get(b.item) ?? 0));
    for (const part of designLines) {
      listOpen += part.hours;
      parcelOpen += part.hours;
      lines.push({
        id: part.id,
        item: part.item,
        label: part.label,
        qty: part.qty,
        ...part.unit ? { unit: part.unit } : {},
        ...part.mode ? { mode: part.mode } : {},
        openHours: part.hours,
        billedHours: part.hours,
        extra: false,
        bucket: "design"
      });
    }
    const aiVariants = selection.tiles["ai-design"];
    if (aiVariants !== void 0) {
      const extraVariants = Math.max(0, aiVariants - getTile("ai-design").includedInBase);
      const baseDesign = parts.reduce((sum, part) => sum + part.hours, 0);
      const variantHours = extraVariants * aiVariantHours(baseDesign);
      listOpen += variantHours;
      parcelOpen += variantHours;
      lines.push({
        id: aiVariantsLineId,
        label: "Variants",
        qty: aiVariants,
        included: getTile("ai-design").includedInBase,
        unit: "designs",
        openHours: variantHours,
        billedHours: variantHours,
        extra: false,
        bucket: "design"
      });
    }
    for (const id of feedbackIds)
      pushFeedback(id);
    const percent = managementPercent();
    const base = lines.filter((line) => line.bucket !== "project").reduce((sum, line) => sum + line.openHours, 0);
    const share = clientDesignPercent();
    const customDesign = choice === "none" ? designParts("custom", amountOf(selection)).reduce((sum, part) => sum + part.hours, 0) : 0;
    const clientDesign = clientDesignHours(customDesign, share);
    const management = managementHours(base + clientDesign, percent);
    listOpen += management;
    parcelOpen += management;
    lines.push({
      id: managementLineId,
      label: "Project management",
      qty: 1,
      mode: clientDesign > 0 ? `${formatHours(percent)}% of ${formatHours(base + clientDesign)}h (${formatHours(base)}h + ${formatHours(share)}% of ${formatHours(customDesign)}h client design)` : `${formatHours(percent)}% of ${formatHours(base)}h`,
      openHours: management,
      billedHours: management,
      extra: false,
      bucket: "project"
    });
    const hours = roundHours(parcelOpen + side);
    const designHours = sumBucket(lines, "design");
    const contentHours = sumBucket(lines, "content");
    const projectHours = sumBucket(lines, "project");
    const implementationOpenHours = sumBucket(lines, "implementation");
    const implementationHours = sumBilled(lines, "implementation");
    const packageOpenHours = roundHours(implementationOpenHours + designHours + projectHours);
    const packageHours = roundHours(hours - contentHours);
    const openHours = roundHours(listOpen);
    return {
      parcel,
      shape: parcel.id,
      label: parcel.label,
      extraTileIds,
      extraCount: extraTileIds.length,
      foundationHours: 0,
      openHours,
      hours,
      savedHours: roundHours(openHours - hours),
      designHours,
      implementationHours,
      implementationOpenHours,
      packageOpenHours,
      packageHours,
      contentHours,
      projectHours,
      lines
    };
  }
  function sumBucket(lines, bucket) {
    return roundHours(lines.filter((line) => line.bucket === bucket).reduce((sum, line) => sum + line.openHours, 0));
  }
  function sumBilled(lines, bucket) {
    return roundHours(lines.filter((line) => line.bucket === bucket).reduce((sum, line) => sum + line.billedHours, 0));
  }
  function pageHits(selection) {
    const hit = pageEdition(selection.websitePages);
    return hit ? [hit] : [];
  }
  function editionOf(selection) {
    let edition = "starter";
    const pages = pageHits(selection);
    const hits = [
      {
        edition: "starter",
        reason: "Content Hub Starter removes HubSpot branding."
      },
      ...pages
    ];
    for (const [id, qty] of Object.entries(selection.tiles)) {
      hits.push(getTile(id).rule.at(qty));
    }
    for (const hit of hits) {
      if (editionRank[hit.edition] > editionRank[edition])
        edition = hit.edition;
    }
    const reasons = [
      ...new Set(hits.filter((hit) => hit.edition === edition && hit.reason.length > 0).map((hit) => hit.reason))
    ];
    for (const hit of pages) {
      if (!reasons.includes(hit.reason))
        reasons.push(hit.reason);
    }
    return { edition, reasons };
  }
  var hubOrder = [
    "marketing",
    "service",
    "sales",
    "commerce",
    "operations",
    "crm"
  ];
  function hubsOf(selection) {
    const byHub = /* @__PURE__ */ new Map();
    for (const [id, qty] of Object.entries(selection.tiles)) {
      if (qty === void 0)
        continue;
      const hub = getTile(id).hub;
      if (!hub)
        continue;
      const current = byHub.get(hub.id);
      if (!current) {
        byHub.set(hub.id, {
          id: hub.id,
          edition: hub.edition,
          title: `${hubName[hub.id]} ${editionLabel[hub.edition]}`,
          details: [hub.detail]
        });
        continue;
      }
      if (!current.details.includes(hub.detail))
        current.details.push(hub.detail);
      if (editionRank[hub.edition] > editionRank[current.edition]) {
        current.edition = hub.edition;
        current.title = `${hubName[hub.id]} ${editionLabel[hub.edition]}`;
      }
    }
    return hubOrder.flatMap((id) => {
      const badge = byHub.get(id);
      return badge ? [badge] : [];
    });
  }
  function pageSpeedOf(selection) {
    let mobile = 90;
    let desktop = 96;
    let accessibility = 96;
    let seo = 94;
    const security = 95;
    const notes = [];
    const sections = selection.tiles.sections ?? 0;
    if (sections > 14) {
      mobile -= 5;
      desktop -= 2;
      notes.push("Performance: a long run of sections weighs more on a phone.");
    }
    if ((selection.tiles["custom-forms"] ?? 0) > 0) {
      accessibility -= 1;
      notes.push("Accessibility: forms need labels, errors, and a visible focus state.");
    }
    if (selection.tiles["blog-post"] !== void 0)
      seo += 2;
    if ((selection.tiles.languages ?? 1) > 1) {
      seo += 1;
      notes.push("SEO: each language needs hreflang. That work is in the language hours.");
    }
    if (selection.websitePages > starterPageCap) {
      seo -= 1;
      notes.push("SEO: a larger site needs unique titles and a checked sitemap.");
    }
    const clamp = (score) => Math.min(100, Math.max(35, score));
    if (notes.length === 0) {
      notes.push("A light build: labelled controls, one language, no third-party player.");
    }
    return {
      mobile: clamp(mobile),
      desktop: clamp(desktop),
      accessibility: clamp(accessibility),
      seo: clamp(seo),
      security: clamp(security),
      notes
    };
  }
  function quote(input) {
    const selection = normalize(input);
    const priced = price(selection);
    const { edition, reasons } = editionOf(selection);
    let usualEditionWarning = null;
    if (priced.parcel && editionRank[edition] > editionRank[priced.parcel.usualEdition]) {
      const because = reasons.join(" ");
      const need = editionLabel[edition];
      const usual = editionLabel[priced.parcel.usualEdition];
      usualEditionWarning = because ? `${priced.parcel.label} is usually Content Hub ${usual}. This set needs ${need}: ${because}` : `${priced.parcel.label} is usually Content Hub ${usual}. This set needs ${need}.`;
    }
    const restore = null;
    const packageReasons = packageReasonsFor(selection);
    const discount = discountOf(selection, priced.hours);
    return {
      selection,
      startingPoint: getStartingPoint(selection.startingPoint),
      shape: priced.shape,
      label: priced.label,
      parcel: priced.parcel,
      extraTileIds: priced.extraTileIds,
      extraCount: priced.extraCount,
      foundationHours: priced.foundationHours,
      openHours: priced.openHours,
      hours: priced.hours,
      savedHours: priced.savedHours,
      designHours: priced.designHours,
      implementationHours: priced.implementationHours,
      implementationOpenHours: priced.implementationOpenHours,
      packageOpenHours: priced.packageOpenHours,
      packageHours: priced.packageHours,
      contentHours: priced.contentHours,
      projectHours: priced.projectHours,
      discount,
      totalHours: roundHours(priced.hours - ((discount == null ? void 0 : discount.hours) ?? 0)),
      packageReasons,
      edition,
      editionReasons: reasons,
      usualEditionWarning,
      hubs: hubsOf(selection),
      lines: priced.lines,
      restore,
      pageSpeed: pageSpeedOf(selection)
    };
  }
  function stepOfLine(line) {
    if (line.bucket === "design")
      return "design";
    if (line.bucket === "content")
      return "content";
    if (line.id === "languages")
      return "languages";
    if (line.id === managementLineId)
      return "basics";
    return basicsTileIds.some((id) => id === line.id) ? "basics" : "addons";
  }
  function stepHours(result, step, bucket) {
    return roundHours(result.lines.filter((line) => stepOfLine(line) === step && (!bucket || line.bucket === bucket)).reduce((sum, line) => sum + line.openHours, 0));
  }
  function aiDesignHours(result) {
    return result.lines.filter((line) => line.bucket === "design" && line.id === `ai-${line.item}`).reduce((sum, line) => sum + line.openHours, 0);
  }
  function aiVariantCost(result) {
    return aiVariantHours(aiDesignHours(result));
  }
  var linkedBasics = ["templates", "sections", "menu", "languages", "training"];
  function fixedCount(design) {
    const choice = designChoices[design];
    if (!choice)
      return -1;
    return (choice.feedbackId ? 1 : 0) + (choice.kind === "ai" ? 1 : 0) + linkedBasics.length;
  }
  function linkNumber(item, qty) {
    var _a2;
    if (item.modes)
      return ((_a2 = item.modes[qty - 1]) == null ? void 0 : _a2.value) ?? 1;
    return Math.max(0, Math.round(qty) - item.min) + 1;
  }
  function fromLinkNumber(item, value) {
    if (item.modes)
      return item.modes.findIndex((mode) => mode.value === value) + 1 || item.initial;
    return value - 1 + item.min;
  }
  var isCoded = (id) => !isAlwaysOn(id) && !designChoices.some((choice) => designIds(choice).includes(id));
  function encodeSelection(selection) {
    const tiles2 = selection.tiles;
    const design = designOf(selection);
    const fixed = [];
    if (design.feedbackId)
      fixed.push(Math.max(1, tiles2[design.feedbackId] ?? 1));
    if (design.kind === "ai")
      fixed.push(Math.max(1, tiles2[design.id] ?? 1));
    for (const id of linkedBasics) {
      fixed.push(hasTile(id) ? linkNumber(getTile(id), tiles2[id] ?? getTile(id).initial) : 1);
    }
    const entries = [];
    for (const [id, qty] of Object.entries(tiles2)) {
      if (!isCoded(id) || !hasTile(id))
        continue;
      const item = getTile(id);
      entries.push([item.code, linkNumber(item, qty)]);
    }
    return packLink({
      over: selection.websitePages > starterPageCap,
      design: designChoices.indexOf(design),
      fixed,
      entries
    });
  }
  function decodeSelection(hash) {
    const packed = unpackLink(codeIn(hash), fixedCount);
    if (!packed)
      return null;
    const choice = designChoices[packed.design];
    if (!choice)
      return null;
    const tilesSelected = { [choice.id]: 1 };
    const fixed = [...packed.fixed];
    if (choice.feedbackId)
      tilesSelected[choice.feedbackId] = fixed.shift() ?? 1;
    if (choice.kind === "ai")
      tilesSelected[choice.id] = fixed.shift() ?? 1;
    for (const id of linkedBasics) {
      const value = fixed.shift() ?? 1;
      if (hasTile(id))
        tilesSelected[id] = fromLinkNumber(getTile(id), value);
    }
    for (const [code, value] of packed.entries) {
      const item = tileByCode(code);
      if (!item || !isCoded(item.id))
        continue;
      tilesSelected[item.id] = fromLinkNumber(item, value);
    }
    return normalize({
      startingPoint: "cms-react",
      websitePages: packed.over ? starterPageCap + 1 : defaultWebsitePages,
      tiles: tilesSelected
    });
  }
  ({
    selection: selectionForShape()
  });
  function hoursLabel(hours) {
    return `${formatHours(hours)}h`;
  }
  function lineHours(result, id) {
    var _a2;
    return ((_a2 = result.lines.find((line) => line.id === id)) == null ? void 0 : _a2.openHours) ?? 0;
  }
  function addCue(result, id) {
    const next = quote(setTile(result.selection, id));
    const design = next.designHours - result.designHours;
    const management = lineHours(next, managementLineId) - lineHours(result, managementLineId);
    return { build: next.hours - result.hours - design - management, design };
  }
  function designFor(result, ...ids) {
    return result.lines.filter((line) => line.bucket === "design").filter((line) => line.item !== void 0 && ids.includes(line.item)).reduce((sum, line) => sum + line.openHours, 0);
  }
  function ruleFor(id, result) {
    var _a2;
    const rule2 = packageRules.find((item) => item.tileId === id && !fromStart(item));
    if (!rule2)
      return;
    const name = packageName[rule2.package];
    const mode = (_a2 = getTile(id).modes) == null ? void 0 : _a2[rule2.at - 1];
    if (mode == null ? void 0 : mode.disabled)
      return;
    const rank = (shape) => shapeChoices.findIndex((item) => item.id === shape);
    return {
      text: `${mode ? mode.label : `${rule2.at}+`} → ${name}`,
      on: rank(result.shape) < rank(rule2.package)
    };
  }
  var fixedIds = ["header", "footer", "setup"];
  function projectIds() {
    return [
      ...tiles.filter((item) => item.place === "basics" && item.bucket === "project").map((item) => item.id),
      managementLineId
    ];
  }
  function fixedHours(result) {
    return fixedIds.reduce((sum, id) => sum + lineHours(result, id), 0);
  }
  var partIds = [
    ...designChoices.flatMap((choice) => [
      choice.id,
      ...choice.feedbackId ? [choice.feedbackId] : []
    ]),
    ...Object.values(partsOf).flat(),
    ...sourceTiles().slice(1).map((item) => item.id)
  ];
  function shelfLanes() {
    const onShelf = shelfTiles();
    return {
      laneIds: onShelf.filter(isReady).map((tile) => tile.id),
      blockedShelfIds: onShelf.filter((tile) => !isReady(tile)).map((tile) => tile.id)
    };
  }
  var {
    laneIds,
    blockedShelfIds
  } = shelfLanes();
  function fromStart(rule2) {
    const item = getTile(rule2.tileId);
    return rule2.exact ? rule2.at === item.initial : rule2.at <= item.min;
  }
  function shelfGroupOf(id) {
    var _a2;
    const own = id === catalogueId ? ((_a2 = shelfSource()) == null ? void 0 : _a2.id) ?? id : id;
    const rule2 = packageRules.find((item) => item.tileId === own && fromStart(item));
    if ((rule2 == null ? void 0 : rule2.package) === "platform")
      return "Needs Platform";
    if ((rule2 == null ? void 0 : rule2.package) === "growth")
      return "Needs Growth";
    return "Any package";
  }
  function quantityLabel(unit, qty) {
    if (qty === 1 && unit.endsWith("s"))
      return `1 ${unit.slice(0, -1)}`;
    return `${qty} ${unit}`;
  }
  function lineName(line) {
    const parts = [line.label];
    if (line.mode)
      parts.push(line.mode);
    if (line.unit && line.unit !== "hours") {
      const count = quantityLabel(line.unit, line.qty);
      const extra = line.included === void 0 ? 0 : line.qty - line.included;
      parts.push(extra > 0 ? `${count} (${line.included} included, ${extra} extra)` : count);
    }
    return parts.join(" · ");
  }
  var breakdownGroups = [
    { key: "design", bucket: "design", label: "Design", heading: "Design", total: "designHours" },
    {
      key: "build",
      bucket: "implementation",
      label: "Build",
      heading: "Build",
      total: "implementationHours"
    },
    {
      key: "content",
      bucket: "content",
      label: "Content",
      heading: "Content",
      total: "contentHours"
    },
    {
      key: "project",
      bucket: "project",
      label: projectName,
      heading: projectName,
      total: "projectHours"
    }
  ];
  function groupRows(result, bucket) {
    return result.lines.filter((line) => line.bucket === bucket && (line.openHours > 0 || line.included !== void 0));
  }
  var minusHours = (hours) => `−${hoursLabel(hours)}`;
  function hoursSummary(result) {
    var _a2;
    const design = designOf(result.selection);
    const groups2 = [];
    for (const group of breakdownGroups) {
      const rows = groupRows(result, group.bucket);
      if (rows.length === 0 && group.key !== "design")
        continue;
      let lines = rows.map((line) => ({
        name: lineName(line),
        hours: line.openHours === 0 && line.included !== void 0 ? "included" : line.openHours
      }));
      if (rows.length === 1 && ((_a2 = rows[0]) == null ? void 0 : _a2.label) === group.label)
        lines = [];
      if (group.key === "design" && design.kind === "none") {
        lines = [{ name: "Provided by the client", hours: null }, ...lines];
      }
      const named = (name) => group.key === "design" ? `${name} (${design.label})` : name;
      groups2.push({
        key: group.key,
        label: named(group.label),
        heading: named(group.heading),
        hours: result[group.total],
        lines
      });
    }
    return {
      title: `${result.label} package · Content Hub ${editionLabel[result.edition]}`,
      groups: groups2,
      discount: result.discount ? {
        name: `AI design discount · ${formatHours(result.discount.percent)}%`,
        hours: result.discount.hours
      } : null,
      total: result.totalHours
    };
  }
  var noEstimate = "the estimate link opens no estimate. Save the estimate again from the estimator.";
  function selectionOf(link) {
    return link ? decodeSelection(link) : null;
  }
  function groupName(group) {
    var _a2;
    return ((_a2 = breakdownGroups.find((item) => item.key === group.key)) == null ? void 0 : _a2.label) ?? group.label;
  }
  var note = (name) => ({ name, quantity: 1, price: 0, discountPercent: 0 });
  function groupLines(group, rate, percent) {
    const name = groupName(group);
    if (group.lines.length === 0) {
      return group.hours > 0 ? [{ name, quantity: group.hours, price: rate, discountPercent: percent }] : [];
    }
    return group.lines.map((line) => {
      if (line.hours === "included")
        return note(`${name} · ${line.name}, included`);
      if (line.hours === null || line.hours === 0)
        return note(`${name} · ${line.name}`);
      return {
        name: `${name} · ${line.name}`,
        quantity: line.hours,
        price: rate,
        discountPercent: percent
      };
    });
  }
  function dayAfter(today, days) {
    const end = new Date(today.getTime() + days * 24 * 60 * 60 * 1e3);
    return end.toISOString().slice(0, 10);
  }
  function lineCents(line) {
    const off = line.quantity * (line.discountAmount ?? 0) * 100;
    return Math.round(line.quantity * line.price * (100 - line.discountPercent) - off);
  }
  function linesTotal(lines) {
    return lines.reduce((sum, line) => sum + lineCents(line), 0) / 100;
  }
  function ownLineIds(saved) {
    return new Set((saved ?? "").split(",").map((id) => id.trim()).filter(Boolean));
  }
  var numberIn = (value) => {
    if (value === null || value === void 0 || value.trim() === "")
      return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  };
  function addedLines(dealLines, ownIds) {
    const own = ownLineIds(ownIds);
    const place = (line) => numberIn(line.properties[hubspotProps.position]) ?? Number.MAX_SAFE_INTEGER;
    return dealLines.filter((line) => !own.has(line.id)).sort((a, b) => place(a) - place(b) || Number(a.id) - Number(b.id));
  }
  function addedLine(line) {
    const value = (name) => numberIn(line.properties[name]) ?? 0;
    return {
      id: line.id,
      name: line.properties[hubspotProps.lineName] || "Line item",
      quantity: value(hubspotProps.quantity),
      price: value(hubspotProps.price),
      discountPercent: value(hubspotProps.discountPercent),
      discountAmount: value(hubspotProps.discountAmount)
    };
  }
  function estimateLines(input) {
    var _a2;
    const selection = selectionOf(input.link);
    if (!selection)
      return { ok: false, problem: noEstimate };
    if (input.rate === null || !Number.isFinite(input.rate)) {
      return { ok: false, problem: "Hourly rate is empty." };
    }
    if (input.rate <= 0)
      return { ok: false, problem: "Hourly rate must be above 0." };
    const result = quote(selection);
    const aiPercent = ((_a2 = result.discount) == null ? void 0 : _a2.percent) ?? 0;
    const extraPercent = input.extraPercent ?? 0;
    if (!Number.isFinite(extraPercent) || extraPercent < 0 || aiPercent + extraPercent > 100) {
      return {
        ok: false,
        problem: `Extra discount % must be from 0 to ${100 - aiPercent}.`
      };
    }
    const percent = aiPercent + extraPercent;
    const summary = hoursSummary(result);
    const lines = summary.groups.flatMap((group) => groupLines(group, input.rate ?? 0, percent));
    const discount = discountNote(aiPercent, extraPercent);
    const editionNotes = [
      note(editionNote(`Content Hub ${editionLabel[result.edition]}`)),
      ...result.hubs.map((hub) => note(editionNote(hub.title)))
    ];
    return {
      ok: true,
      selection: result.selection,
      result,
      code: encodeSelection(result.selection),
      title: `${input.dealName.trim() || "Website"} · ${result.label} package`,
      endDate: dayAfter(input.today, quoteDays),
      hours: result.totalHours,
      packageLabel: result.label,
      aiPercent,
      extraPercent,
      lines,
      discountNote: discount ? note(discount) : null,
      editionNotes,
      total: linesTotal(lines)
    };
  }
  function codeFromLink(link) {
    const selection = (link ? decodeSelection(link) : null) ?? selectionForShape();
    return encodeSelection(quote(selection).selection);
  }
  var linkFor = (code) => `${siteUrl}#${code}`;
  function selectionOf2(code) {
    return decodeSelection(code) ?? selectionForShape();
  }
  var noHours = () => ({ design: 0, build: 0, content: 0, project: 0 });
  function splitOf(result, ...ids) {
    const split = noHours();
    split.design = designFor(result, ...ids);
    for (const line of result.lines) {
      if (!ids.includes(line.id))
        continue;
      if (line.bucket === "implementation")
        split.build += line.openHours;
      else if (line.bucket === "content")
        split.content += line.openHours;
      else if (line.bucket === "project")
        split.project += line.openHours;
    }
    return split;
  }
  var total = (split) => split.design + split.build + split.content + split.project;
  var rowLabel = (tile) => tile.id === "blog-setups" ? placeName.blog : tile.id === catalogueId ? placeName.catalogue : tile.label;
  var optionLabel = (mode) => mode.group ? `${mode.group}: ${mode.label}` : mode.label;
  function tags(result, tile, qty) {
    const out = [];
    const tier = tierMark(tile, qty ?? tile.initial);
    if (tier)
      out.push(tier);
    if (tile.badge === "planned" || tile.disabled)
      out.push("In development");
    else if (tile.badge === "new")
      out.push("New");
    const rule2 = ruleFor(tile.id, result);
    if (rule2 == null ? void 0 : rule2.on)
      out.push(rule2.text);
    return out;
  }
  function noteFor(result, tile, qty) {
    const choice = choiceOf(result.selection);
    if (tile.modes && qty !== void 0)
      return optionNotes(tile, choice)[qty - 1] ?? "";
    return tileNote(tile, choice);
  }
  function controlsFor(result, tile, qty) {
    var _a2;
    const tiles2 = result.selection.tiles;
    const out = [];
    if (tile.modes && tile.modes.length > 0) {
      out.push({
        kind: "choice",
        id: tile.id,
        label: tile.label,
        value: String(qty),
        options: tile.modes.map((mode, index) => ({
          value: String(index + 1),
          label: optionLabel(mode),
          ...mode.disabled ? { disabled: true } : {}
        }))
      });
    } else if (tile.hourInput) {
      const design = tile.designInput;
      out.push({
        kind: "hours",
        id: tile.id,
        label: design ? "Build hours" : "Hours",
        value: qty,
        max: tile.max,
        missing: !qty && !(design && tiles2[design])
      });
      if (design) {
        out.push({
          kind: "hours",
          id: design,
          label: "Design hours",
          value: tiles2[design] ?? 0,
          max: getTile(design).max,
          missing: false
        });
      }
    } else if (tile.unit && tile.max > tile.min) {
      out.push({
        kind: "stepper",
        id: tile.id,
        label: tile.label,
        value: qty,
        min: tile.min,
        max: tile.max,
        step: tile.step,
        unit: tile.unit,
        ...tile.includedInBase > 0 ? { included: tile.includedInBase } : {}
      });
    }
    if (tile.countedBy) {
      const owner = (_a2 = Object.entries(partsOf).find(([, parts]) => parts.includes(tile.id))) == null ? void 0 : _a2[0];
      const blogs = owner ? tiles2[owner] ?? 0 : 0;
      if (blogs > 1) {
        const counter = getTile(tile.countedBy);
        out.push({
          kind: "stepper",
          id: counter.id,
          label: `${tile.label}: how many`,
          value: tiles2[counter.id] ?? 1,
          min: 1,
          max: blogs,
          step: 1,
          unit: counter.unit ?? ""
        });
      }
    }
    return out;
  }
  function tileRow(result, tile) {
    var _a2;
    const tiles2 = result.selection.tiles;
    const qty = tiles2[tile.id];
    const on = qty !== void 0;
    const owner = (_a2 = Object.entries(partsOf).find(([, parts2]) => parts2.includes(tile.id))) == null ? void 0 : _a2[0];
    const required = owner !== void 0 && requiredPartsOf(owner).includes(tile.id);
    const parts = (partsOf[tile.id] ?? []).filter((id) => id !== "catalogue-custom").map((id) => tileRow(result, getTile(id)));
    const ids = [tile.id, ...partsOf[tile.id] ?? []].flatMap((id) => {
      const counter = getTile(id).countedBy;
      return counter ? [id, counter] : [id];
    });
    const split = on ? splitOf(result, ...ids) : noHours();
    return {
      id: tile.id,
      label: rowLabel(tile),
      note: noteFor(result, tile, qty),
      hours: total(split),
      split,
      kind: tile.bucket === "implementation" ? "build" : tile.bucket,
      on,
      switchable: !isAlwaysOn(tile.id) && !required,
      disabled: !!tile.disabled || isBlocked(tiles2, tile.id),
      tags: tags(result, tile, qty),
      controls: on ? controlsFor(result, tile, qty) : [],
      parts: on ? parts.map((part) => cued(result, part)) : parts,
      add: null
    };
  }
  function catalogueRow(result) {
    const tiles2 = result.selection.tiles;
    const source = sourceIn(tiles2);
    const sources = catalogueSources();
    const tile = getTile(source ?? catalogueId);
    const qty = source ? tiles2[source] : void 0;
    const controls = [];
    if (source && sources.length > 1) {
      controls.push({
        kind: "choice",
        id: "source",
        label: "Source",
        value: source,
        options: sources.map((item) => ({
          value: item.id,
          label: item.source ?? item.label,
          ...item.disabled ? { disabled: true } : {}
        }))
      });
    }
    if (source && qty !== void 0) {
      controls.push(...controlsFor(result, tile, qty).map((control) => control.kind === "choice" ? { ...control, label: "Complexity" } : control));
    }
    if (tiles2["catalogue-custom"] !== void 0) {
      controls.push(...controlsFor(result, getTile("catalogue-custom"), tiles2["catalogue-custom"]));
    }
    const parts = (partsOf[catalogueId] ?? []).filter((id) => id !== "catalogue-custom").map((id) => tileRow(result, getTile(id)));
    const split = source ? splitOf(result, source, "catalogue-custom", ...partsOf[catalogueId] ?? []) : noHours();
    return {
      id: catalogueId,
      label: placeName.catalogue,
      note: noteFor(result, tile, qty),
      hours: total(split),
      split,
      kind: "build",
      on: source !== void 0,
      switchable: true,
      disabled: !sources.some((item) => !item.disabled),
      tags: tags(result, tile, qty),
      controls,
      parts: source ? parts.map((part) => cued(result, part)) : [],
      add: null
    };
  }
  function cued(result, part) {
    if (part.on || !part.switchable || part.disabled || getTile(part.id).hourInput)
      return part;
    return { ...part, add: addCue(result, part.id) };
  }
  function designPart(result) {
    const tiles2 = result.selection.tiles;
    const chosen = designOf(result.selection);
    const options = designChoices.map((choice) => ({
      value: choice.id,
      label: choice.label
    }));
    const extra = (tile, label, lineId, note2) => {
      const row = tileRow(result, tile);
      const split = { ...noHours(), design: lineHours(result, lineId) };
      return {
        ...row,
        label,
        note: note2,
        hours: split.design,
        split,
        kind: "design",
        switchable: false,
        controls: row.controls.map((control) => control.kind === "stepper" ? { ...control, label, from: tile.includedInBase } : control)
      };
    };
    const rows = [];
    if (chosen.feedbackId && tiles2[chosen.feedbackId] !== void 0) {
      const feedback = getTile(chosen.feedbackId);
      rows.push(extra(feedback, "Extra feedback", chosen.feedbackId, noteFor(result, feedback, void 0)));
    }
    if (chosen.kind === "ai") {
      const variants = getTile(chosen.id);
      rows.push(extra(variants, "Extra variants", madeLineIds.variants, `${variants.includedInBase} included, then ${hoursLabel(aiVariantCost(result))} each`));
    }
    const totals = Object.fromEntries(designChoices.map((choice) => [
      choice.id,
      choice.id === chosen.id ? result.totalHours : quote(withDesign(result.selection, choice.id)).totalHours
    ]));
    return {
      choice: { kind: "choice", id: "design", label: "Design", value: chosen.id, options },
      totals,
      note: chosen.note,
      extra: rows.reduce((sum, row) => sum + row.split.design, 0),
      rows
    };
  }
  function pagesRow(result) {
    const over = result.selection.websitePages > starterPageCap;
    const tier = pageEdition(result.selection.websitePages);
    return {
      id: "pages",
      label: "Website pages",
      note: `Adds no hours. ${starterPageCap}+ needs Professional`,
      hours: 0,
      split: noHours(),
      kind: "none",
      on: true,
      switchable: false,
      disabled: false,
      tags: tier ? [tier.edition === "enterprise" ? "Ent" : "Pro"] : [],
      controls: [
        {
          kind: "choice",
          id: "pages",
          label: "Website pages",
          value: over ? "over" : "under",
          options: [
            { value: "under", label: `Up to ${starterPageCap}` },
            { value: "over", label: `${starterPageCap}+` }
          ]
        }
      ],
      parts: [],
      add: null
    };
  }
  function managementRow(result) {
    const line = result.lines.find((item) => item.id === managementLineId);
    const split = { ...noHours(), project: (line == null ? void 0 : line.openHours) ?? 0 };
    return {
      id: managementLineId,
      label: "Project management",
      note: (line == null ? void 0 : line.mode) ?? "",
      hours: split.project,
      split,
      kind: "project",
      on: true,
      switchable: false,
      disabled: false,
      tags: [],
      controls: [],
      parts: [],
      add: null
    };
  }
  function basicsPart(result) {
    const rows = ["templates", "sections", "menu", "languages"].map((id) => tileRow(result, getTile(id)));
    const projects = projectIds();
    const folds = [
      {
        id: "fixed",
        title: "Header, footer and launch",
        note: "Always in: on every page, and the go-live",
        sums: { ...noHours(), design: designFor(result, ...fixedIds), build: fixedHours(result) },
        rows: fixedIds.map((id) => tileRow(result, getTile(id)))
      },
      {
        id: "project",
        title: projectName,
        note: "Always in: kick-off, training, project management",
        sums: {
          ...noHours(),
          project: projects.reduce((sum, id) => sum + lineHours(result, id), 0)
        },
        rows: [
          ...projects.filter((id) => id !== managementLineId).map((id) => tileRow(result, getTile(id))),
          managementRow(result)
        ]
      }
    ];
    return {
      sums: {
        ...noHours(),
        project: stepHours(result, "basics", "project"),
        design: designFor(result, ...basicsTileIds),
        build: stepHours(result, "basics", "implementation") + stepHours(result, "languages")
      },
      rows: [...rows, pagesRow(result)],
      folds
    };
  }
  function featuresPart(result) {
    const tiles2 = result.selection.tiles;
    const on = laneIds.filter((id) => isIn(tiles2, id));
    return {
      count: on.length,
      of: laneIds.length,
      sums: {
        content: stepHours(result, "content"),
        design: designFor(result, ...laneIds, ...partIds),
        build: stepHours(result, "addons", "implementation"),
        project: stepHours(result, "addons", "project")
      },
      rows: on.map((id) => id === catalogueId ? catalogueRow(result) : tileRow(result, getTile(id)))
    };
  }
  var shelfGroups = [
    ["Any package", "Any package"],
    ["Needs Growth", "Growth"],
    ["Needs Platform", "Platform"]
  ];
  function shelfPart(result) {
    const tiles2 = result.selection.tiles;
    const off = laneIds.filter((id) => !isIn(tiles2, id));
    const shelfRow = (id) => {
      const tile = getTile(id);
      const blocked = blockedShelfIds.includes(id);
      const mark = tierMark(tile);
      return {
        id,
        label: rowLabel(tile),
        note: tileNote(tile, choiceOf(result.selection)),
        tags: [...mark ? [mark] : [], ...blocked ? ["In development"] : []],
        add: blocked || tile.hourInput ? null : addCue(result, id),
        blocked
      };
    };
    const groups2 = shelfGroups.map(([rule2, title]) => ({
      title,
      rows: [
        ...off.filter((id) => shelfGroupOf(id) === rule2),
        ...blockedShelfIds.filter((id) => shelfGroupOf(id) === rule2)
      ].map(shelfRow)
    })).filter((group) => group.rows.length > 0);
    return { count: off.length, groups: groups2 };
  }
  function missingEntries(result) {
    const tiles2 = result.selection.tiles;
    return Object.keys(tiles2).map((id) => getTile(id)).filter((tile) => tile.hourInput && !tile.designOf && !tiles2[tile.id] && !(tile.designInput && tiles2[tile.designInput])).map((tile) => tile.id === "catalogue-custom" ? "Product catalogue (Custom)" : tile.label);
  }
  function curve(result) {
    var _a2;
    if (choiceOf(result.selection) !== "ai")
      return null;
    const bands = aiDiscountBands();
    const last = ((_a2 = bands.at(-1)) == null ? void 0 : _a2.from) ?? 100;
    const end = Math.max(last * 2, Math.ceil(result.hours * 1.25 / 10) * 10, 50);
    const points = [];
    for (let hours = 10; hours <= end; hours += 10) {
      points.push({ hours, percent: Math.round(discountShare(hours, bands) / hours * 10) / 10 });
    }
    return points;
  }
  function estimateView(code) {
    const result = quote(selectionOf2(code));
    const summary = hoursSummary(result);
    const finalCode = encodeSelection(result.selection);
    return {
      code: finalCode,
      link: linkFor(finalCode),
      hours: result.hours,
      totalHours: result.totalHours,
      discount: result.discount,
      packageLabel: result.label,
      edition: `Content Hub ${editionLabel[result.edition]}`,
      packageReasons: result.packageReasons,
      editionReasons: result.editionReasons,
      totals: {
        design: result.designHours,
        build: result.implementationHours,
        content: result.contentHours,
        project: result.projectHours
      },
      design: designPart(result),
      basics: basicsPart(result),
      features: featuresPart(result),
      shelf: shelfPart(result),
      breakdown: {
        title: summary.title,
        groups: summary.groups.map((group) => ({
          heading: group.heading,
          hours: hoursLabel(group.hours),
          lines: group.lines.map((line) => ({
            name: line.name,
            hours: line.hours === null ? "" : line.hours === "included" ? "included" : hoursLabel(line.hours)
          }))
        })),
        discount: summary.discount ? { name: summary.discount.name, hours: minusHours(summary.discount.hours) } : null,
        total: hoursLabel(summary.total)
      },
      missing: missingEntries(result),
      curve: curve(result)
    };
  }
  var groupLabels = breakdownGroups.map((group) => group.label);
  var includedMark = ", included";
  function placeOf2(name) {
    const at = name.indexOf(" · ");
    const head = at > 0 ? name.slice(0, at) : name;
    if (!groupLabels.includes(head))
      return { group: "", short: name, included: false };
    const rest = at > 0 ? name.slice(at + 3) : name;
    const included = rest.endsWith(includedMark);
    return {
      group: head,
      short: included ? rest.slice(0, -includedMark.length) : rest,
      included
    };
  }
  function previewQuote(code, rate, extraPercent, dealName, dealLines = [], ownIds = null) {
    const lines = estimateLines({ link: code, rate, extraPercent, dealName, today: /* @__PURE__ */ new Date() });
    if (!lines.ok)
      return { ok: false, problem: lines.problem };
    const ours = (line) => ({
      ...line,
      ...placeOf2(line.name),
      discountAmount: 0,
      amount: lineCents(line) / 100,
      byHand: false
    });
    const added = addedLines(dealLines, ownIds).map(addedLine);
    const byHand = added.map(({ id: _id, ...line }) => ({
      ...line,
      group: "",
      short: line.name,
      included: false,
      amount: lineCents(line) / 100,
      byHand: true
    }));
    const addedTotal = linesTotal(added);
    return {
      ok: true,
      title: lines.title,
      lines: [
        ...lines.lines.map(ours),
        ...lines.discountNote ? [ours(lines.discountNote)] : [],
        ...byHand,
        ...lines.editionNotes.map(ours)
      ],
      estimateTotal: lines.total,
      addedTotal,
      total: Math.round((lines.total + addedTotal) * 100) / 100,
      aiPercent: lines.aiPercent,
      extraPercent: lines.extraPercent
    };
  }
  function statusParts(status) {
    var _a2;
    return {
      when: ((_a2 = /\d{1,2} [A-Z][a-z]+ \d{4}, \d{2}:\d{2} UTC/.exec(status)) == null ? void 0 : _a2[0]) ?? null,
      what: status.split(/ UTC: /)[1] ?? status
    };
  }
  function stepStates(input) {
    var _a2;
    const { status, quoteId, savedHours, changed } = input;
    const last = status ? statusParts(status) : { when: null };
    const savedLast = !!(status == null ? void 0 : status.startsWith(statusStarts.saved));
    const quoted = !!status && (status.startsWith(statusStarts.quoted) || /^Draft quote \d+ made /.test(status));
    const day = ((_a2 = last.when) == null ? void 0 : _a2.split(",")[0]) ?? null;
    const known = !!status && !!day && (savedLast || quoted);
    const note2 = !known ? "Saved earlier" : savedLast ? `Saved ${day}` : `Used in the draft quote, ${day}`;
    const more = !known ? null : savedLast ? status : `Saved with the draft quote, ${last.when}.`;
    const save = savedHours === null ? {
      tone: "warning",
      title: "Not saved yet",
      why: null,
      note: "Nothing saved yet",
      more: null
    } : {
      ...{ tone: "success", title: "Saved", why: null },
      note: note2,
      more
    };
    const quoteStep = (status == null ? void 0 : status.startsWith(statusStarts.notDone)) ? { tone: "error", title: "Not done", why: status } : !quoteId ? { tone: "default", title: "No quote yet", why: null } : savedLast || changed ? {
      tone: "warning",
      title: "Out of date",
      why: "The draft quote was made from an earlier estimate. Create quote makes a new one."
    } : quoted ? { tone: "success", title: "Draft quote ready", why: status } : { tone: "default", title: "Draft quote", why: status ?? null };
    return { save, quote: quoteStep };
  }
  var lineItemProps = [
    hubspotProps.lineName,
    hubspotProps.quantity,
    hubspotProps.price,
    hubspotProps.discountPercent,
    hubspotProps.discountAmount,
    hubspotProps.position
  ];
  var estimatorUrl = siteUrl;
  function isCrmPropertiesResponse(data) {
    if (
      // Confirm the data is a defined object
      data === null || typeof data !== "object" || // Confirm all keys and values are strings, or null
      !Object.keys(data).every((key) => typeof key === "string" && (typeof data[key] === "string" || data[key] === null))
    ) {
      return false;
    }
    return true;
  }
  const fetchCrmProperties = async (propertyNames, propertiesUpdatedCallback, options) => {
    let response;
    let result;
    try {
      response = await getWorkerGlobals().hsWorkerAPI.fetchCrmProperties(propertyNames, propertiesUpdatedCallback, options);
      result = await response.json();
    } catch (error) {
      throw error instanceof Error ? error : new Error("Failed to fetch CRM properties: Unknown error");
    }
    if (result.error) {
      throw new Error(result.error);
    }
    if (!isCrmPropertiesResponse(result.data)) {
      throw new Error("Invalid response format");
    }
    return {
      data: result.data,
      cleanup: result.cleanup || (() => {
      })
    };
  };
  const DEFAULT_OPTIONS$3 = {};
  createUnpaginatedHook({
    fetchFn: (propertyNames, options, onProgressiveData) => fetchCrmProperties(propertyNames, onProgressiveData, options),
    extractData: (data) => data,
    defaultData: {},
    defaultOptions: DEFAULT_OPTIONS$3,
    defaultErrorMessage: "Failed to fetch CRM properties"
  });
  function isAssociationsResponse(data) {
    if (data === null || typeof data !== "object" || !Array.isArray(data.results) || typeof data.hasMore !== "boolean" || typeof data.nextOffset !== "number") {
      return false;
    }
    return data.results.every((result) => result !== null && typeof result === "object" && typeof result.toObjectId === "number" && Array.isArray(result.associationTypes) && result.properties !== null && typeof result.properties === "object");
  }
  const fetchAssociations = async (request, options) => {
    let response;
    let result;
    try {
      response = await getWorkerGlobals().hsWorkerAPI.fetchAssociations(request, options);
      result = await response.json();
    } catch (error) {
      throw error instanceof Error ? error : new Error("Failed to fetch associations: Unknown error");
    }
    if (result.error) {
      throw new Error(result.error);
    }
    if (!isAssociationsResponse(result.data)) {
      throw new Error("Invalid response format");
    }
    return {
      data: result.data,
      cleanup: result.cleanup || (() => {
      })
    };
  };
  const DEFAULT_OPTIONS$2 = {};
  createPaginatedHook({
    hookName: "useAssociations",
    fetchFn: (config2, options, cursor, pageSize) => fetchAssociations({
      toObjectType: config2 == null ? void 0 : config2.toObjectType,
      properties: config2 == null ? void 0 : config2.properties,
      pageLength: pageSize,
      offset: cursor
    }, {
      propertiesToFormat: options.propertiesToFormat,
      formattingOptions: options.formattingOptions
    }),
    extractPage: (data) => ({
      results: data.results,
      hasMore: data.hasMore,
      nextCursor: data.nextOffset
    }),
    defaultOptions: DEFAULT_OPTIONS$2,
    defaultErrorMessage: "Failed to fetch associations"
  });
  const fetchRecordAssociationsCurrent = (request) => fetchFromWorker({
    call: () => getWorkerGlobals().hsWorkerAPI.fetchRecordAssociationsCurrent(request),
    isValid: isRecordAssociationsResponse,
    fallbackMessage: "Failed to fetch record associations: Unknown error"
  });
  const DEFAULT_OPTIONS$1 = {};
  const _useRecordAssociationsCurrentBase = createPaginatedHook({
    fetchFn: (config2, options, cursor, pageSize) => fetchRecordAssociationsCurrent({
      toObjectType: config2.toObjectType,
      properties: config2.properties,
      pageSize,
      after: cursor,
      format: options
    }),
    extractPage: (data) => ({
      results: data.results,
      hasMore: data.hasMore,
      nextCursor: data.nextAfter
    }),
    defaultOptions: DEFAULT_OPTIONS$1,
    defaultErrorMessage: "Failed to fetch record associations"
  });
  function useRecordAssociationsCurrentInternal({ format = DEFAULT_OPTIONS$1, pageSize, ...config2 }) {
    return _useRecordAssociationsCurrentBase({ ...config2, pageLength: pageSize }, format);
  }
  const useRecordAssociationsCurrent = createMockAwareHook("useRecordAssociationsCurrent", useRecordAssociationsCurrentInternal);
  const fetchRecordPropertiesCurrent = (options) => fetchFromWorker({
    call: () => getWorkerGlobals().hsWorkerAPI.fetchRecordPropertiesCurrent(options),
    isValid: isRecordPropertiesResponse,
    fallbackMessage: "Failed to fetch record properties: Unknown error"
  });
  const DEFAULT_OPTIONS = {};
  const _useRecordPropertiesCurrentBase = createUnpaginatedHook({
    fetchFn: (config2, options) => fetchRecordPropertiesCurrent({ ...config2, format: options }),
    extractData: (data) => data,
    defaultData: {},
    defaultOptions: DEFAULT_OPTIONS,
    defaultErrorMessage: "Failed to fetch record properties"
  });
  function useRecordPropertiesCurrentInternal({ format = DEFAULT_OPTIONS, ...config2 }) {
    const { data, error, isLoading, isRefetching, refetch } = _useRecordPropertiesCurrentBase(config2, format);
    return { properties: data, error, isLoading, isRefetching, refetch };
  }
  const useRecordPropertiesCurrent = createMockAwareHook("useRecordPropertiesCurrent", useRecordPropertiesCurrentInternal);
  async function callFunction(parameters) {
    try {
      const answer = await hubspot.serverless("estimate_actions", { parameters });
      const body = answer !== null && typeof answer === "object" && "body" in answer ? answer.body : answer;
      if (body !== null && typeof body === "object" && "ok" in body) return body;
      return { ok: false, message: "The app's function gave no answer." };
    } catch (error) {
      return { ok: false, message: error instanceof Error ? error.message : String(error) };
    }
  }
  const dealPropNames = ["dealname", "deal_currency_code", ...Object.values(dealProps)];
  const watchedProps = [dealProps.rate, dealProps.extra, "amount", "hs_num_of_associated_line_items"];
  function useDeal(actions) {
    const record = useRecordPropertiesCurrent({ properties: dealPropNames });
    const items = useRecordAssociationsCurrent({
      toObjectType: "0-8",
      properties: lineItemProps,
      pageSize: 100
    });
    const refetch = async () => {
      await Promise.all([record.refetch(), items.refetch()]);
    };
    const latest = require$$0.useRef(refetch);
    latest.current = refetch;
    const listening = require$$0.useRef(false);
    require$$0.useEffect(() => {
      if (listening.current) return;
      listening.current = true;
      actions.onCrmPropertiesUpdate(watchedProps, () => void latest.current());
    }, [actions]);
    const own = record.properties.deal_currency_code || null;
    const [accountCurrency, setAccountCurrency] = require$$0.useState(null);
    const asked = require$$0.useRef(false);
    require$$0.useEffect(() => {
      if (record.isLoading || own || asked.current) return;
      asked.current = true;
      void callFunction({ action: "currency" }).then((answer) => {
        if (answer.ok && answer.currency) setAccountCurrency(answer.currency);
      });
    }, [record.isLoading, own]);
    const lines = items.results.map((item) => ({
      id: String(item.toObjectId),
      properties: item.properties
    }));
    return {
      properties: record.properties,
      /** The deal's currency, or the account's when the deal has none; null until known. */
      currency: own ?? accountCurrency,
      isLoading: record.isLoading,
      lines,
      linesLoading: items.isLoading,
      /** More than 100 line items: the preview shows the first 100. */
      moreLines: items.pagination.hasNextPage,
      refetch
    };
  }
  function number(value) {
    if (value === null || value === void 0 || value.trim() === "") return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  function money(value, currency, cents = true) {
    const digits = cents ? 2 : 0;
    const amount = value.toLocaleString("en-GB", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
    return currency ? `${amount} ${currency}` : amount;
  }
  const hoursText = (hours) => `${Math.round(hours * 100) / 100}h`;
  function dealPreview(code, deal) {
    const props = deal.properties;
    return previewQuote(
      code,
      number(props[dealProps.rate]),
      number(props[dealProps.extra]),
      props.dealname ?? "",
      deal.lines,
      props[dealProps.lineIds] ?? null
    );
  }
  function newSession() {
    const random = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    return `s-${random}`;
  }
  function ResultAlert({ result }) {
    if (!result) return null;
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      Alert,
      {
        title: result.ok ? "Done" : result.quiet ? "Nothing saved" : "Not done",
        variant: result.ok ? "success" : result.quiet ? "info" : "danger",
        children: [
          result.message,
          result.report && result.report.length > 0 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(List, { variant: "unordered", children: result.report.map((line) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { children: line }, line, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 192,
            columnNumber: 13
          }, this)) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 190,
            columnNumber: 9
          }, this) : null
        ]
      },
      void 0,
      true,
      {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 184,
        columnNumber: 5
      },
      this
    );
  }
  function DealInputs() {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CrmPropertyList, { properties: [dealProps.rate, dealProps.extra], direction: "row" }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 202,
      columnNumber: 10
    }, this);
  }
  const hoursKinds = ["design", "build", "content", "project"];
  const kindVariant = {
    design: "warning",
    build: "default",
    content: "success",
    project: "info"
  };
  const kindName = {
    design: "Design",
    build: "Build",
    content: "Content",
    project: "Project"
  };
  function Figure({ kind, text }) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(StatusTag, { variant: kindVariant[kind], children: text }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 230,
      columnNumber: 10
    }, this);
  }
  const groupKind = (heading) => {
    const name = heading.toLowerCase();
    if (name.startsWith("design")) return "design";
    if (name.startsWith("content")) return "content";
    if (name.startsWith("project")) return "project";
    return "build";
  };
  const lineIndent = "  ";
  function Breakdown({ view }) {
    const { breakdown } = view;
    const bold = (text) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, format: { fontWeight: "bold" }, children: text }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 300,
      columnNumber: 5
    }, this);
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Box, { children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { format: { fontWeight: "bold" }, children: breakdown.title }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 306,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Table, { bordered: false, density: "condensed", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableBody, { children: [
        breakdown.groups.flatMap((group) => [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Figure, { kind: groupKind(group.heading), text: group.heading }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 312,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 311,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: bold(group.hours) }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 314,
              columnNumber: 15
            }, this)
          ] }, group.heading, true, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 310,
            columnNumber: 13
          }, this),
          ...group.lines.map((line) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { children: `${lineIndent}${line.name}` }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 320,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: line.hours === "included" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: "included" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 323,
              columnNumber: 21
            }, this) : line.hours }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 321,
              columnNumber: 17
            }, this)
          ] }, `${group.heading} ${line.name}`, true, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 319,
            columnNumber: 15
          }, this))
        ]),
        breakdown.discount ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { children: "Before the AI discount" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 336,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: hoursText(view.hours) }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 337,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 335,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { children: breakdown.discount.name }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 342,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: breakdown.discount.hours }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 343,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 341,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 334,
          columnNumber: 13
        }, this) : null,
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { children: bold("Total") }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 350,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: bold(breakdown.total) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 351,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 349,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 308,
        columnNumber: 9
      }, this) }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 307,
        columnNumber: 7
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 305,
      columnNumber: 5
    }, this);
  }
  const TotalRow = ({ label, value, bold }) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { colSpan: 4, children: bold ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, format: { fontWeight: "bold" }, children: label }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 369,
      columnNumber: 9
    }, void 0) : label }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 367,
      columnNumber: 5
    }, void 0),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", children: bold ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, format: { fontWeight: "bold" }, children: value }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 378,
      columnNumber: 9
    }, void 0) : value }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 376,
      columnNumber: 5
    }, void 0)
  ] }, void 0, true, {
    fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
    lineNumber: 366,
    columnNumber: 3
  }, void 0);
  function previewRows(lines) {
    const rows = [];
    let group = "";
    let byHand = false;
    lines.forEach((line, index) => {
      const key = `${index} ${line.name}`;
      const heading = line.byHand ? "Added to the deal by hand" : line.group;
      if (heading && heading !== group && !(line.byHand && byHand)) {
        rows.push(
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { colSpan: 5, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            Text,
            {
              inline: true,
              format: { fontWeight: "bold", textTransform: "uppercase" },
              variant: "microcopy",
              children: heading
            },
            void 0,
            false,
            {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 401,
              columnNumber: 13
            },
            this
          ) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 400,
            columnNumber: 11
          }, this) }, `${key} head`, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 399,
            columnNumber: 9
          }, this)
        );
      }
      group = heading;
      byHand = line.byHand;
      const note2 = !line.byHand && !line.included && line.price === 0;
      if (note2) {
        rows.push(
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { colSpan: 5, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: line.short }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 419,
            columnNumber: 13
          }, this) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 418,
            columnNumber: 11
          }, this) }, key, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 417,
            columnNumber: 9
          }, this)
        );
        return;
      }
      rows.push(
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { children: line.short }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 429,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: line.included ? "" : String(line.quantity) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 430,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: line.included ? "" : money(line.price, null) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 433,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: line.discountPercent ? `${line.discountPercent}%` : line.discountAmount ? `${money(line.discountAmount, null)} each` : "" }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 436,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableCell, { align: "right", width: "min", children: line.included ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: "included" }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 445,
            columnNumber: 13
          }, this) : money(line.amount, null) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 443,
            columnNumber: 9
          }, this)
        ] }, key, true, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 428,
          columnNumber: 7
        }, this)
      );
    });
    return rows;
  }
  function QuoteTab({ code, deal }) {
    const currency = deal.currency;
    const [refreshing, setRefreshing] = require$$0.useState(false);
    const preview = dealPreview(code, deal);
    const byHand = preview.ok ? preview.lines.filter((line) => line.byHand).length : 0;
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "sm", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(DealInputs, {}, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 467,
        columnNumber: 7
      }, this),
      !preview.ok ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Alert, { title: "No quote yet", variant: "info", children: preview.problem }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 469,
        columnNumber: 9
      }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "row", justify: "between", align: "center", gap: "sm", wrap: "wrap", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Box, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { format: { fontWeight: "bold" }, children: preview.title }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 476,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { variant: "microcopy", children: [
              "The draft quote's lines, before it is made.",
              " ",
              deal.linesLoading ? "Reading the deal's line items…" : byHand === 1 ? "1 line added to the deal by hand goes in as it is." : byHand > 1 ? `${byHand} lines added to the deal by hand go in as they are.` : "No lines added to the deal by hand.",
              deal.moreLines ? " The deal has over 100 line items: this shows the first 100." : ""
            ] }, void 0, true, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 477,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 475,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            Button,
            {
              size: "xs",
              variant: "secondary",
              disabled: refreshing,
              onClick: async () => {
                setRefreshing(true);
                await deal.refetch();
                setRefreshing(false);
              },
              children: refreshing ? "Reading…" : "Read the deal again"
            },
            void 0,
            false,
            {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 491,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 474,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Table, { bordered: false, density: "condensed", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableHead, { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRow, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableHeader, { children: "Line" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 507,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableHeader, { align: "right", width: "min", children: "Qty" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 508,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableHeader, { align: "right", width: "min", children: "Price" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 511,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableHeader, { align: "right", width: "min", children: "Discount" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 514,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableHeader, { align: "right", width: "min", children: "Amount" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 517,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 506,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 505,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableBody, { children: [
            previewRows(preview.lines),
            byHand > 0 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TotalRow, { label: "The estimate", value: money(preview.estimateTotal, null) }, void 0, false, {
                fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
                lineNumber: 526,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TotalRow, { label: "Added by hand", value: money(preview.addedTotal, null) }, void 0, false, {
                fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
                lineNumber: 527,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 525,
              columnNumber: 17
            }, this) : null,
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              TotalRow,
              {
                label: currency ? `Total (${currency})` : "Total",
                value: money(preview.total, null),
                bold: true
              },
              void 0,
              false,
              {
                fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
                lineNumber: 532,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 522,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 504,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 473,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 466,
      columnNumber: 5
    }, this);
  }
  function MessageTag({ state }) {
    return state.why ? (
      /* A Tooltip takes one child: one string */
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tag, { variant: state.tone, overlay: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tooltip, { placement: "bottom", children: state.why }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 552,
        columnNumber: 40
      }, this), children: `${state.title} ⓘ` }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 552,
        columnNumber: 5
      }, this)
    ) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tag, { variant: state.tone, children: state.title }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 556,
      columnNumber: 5
    }, this);
  }
  function StepBox({
    step,
    title,
    message,
    figure,
    details,
    buttons
  }) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tile, { compact: true, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "md", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "sm", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "xs", align: "start", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(StepHead, { step, title }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 587,
            columnNumber: 13
          }, this),
          message
        ] }, void 0, true, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 586,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Divider, { size: "extra-small" }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 590,
          columnNumber: 11
        }, this),
        figure,
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Divider, { size: "extra-small" }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 592,
          columnNumber: 11
        }, this),
        details ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "sm", align: "start", children: details }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 594,
          columnNumber: 13
        }, this) : null
      ] }, void 0, true, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 585,
        columnNumber: 9
      }, this),
      buttons
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 584,
      columnNumber: 7
    }, this) }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 583,
      columnNumber: 5
    }, this);
  }
  function StepRow({ children }) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(AutoGrid, { columnWidth: 180, flexible: true, gap: "sm", children }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 610,
      columnNumber: 5
    }, this);
  }
  function StepHead({ step, title }) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, format: { fontWeight: "demibold" }, children: `${step}. ${title}` }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 618,
      columnNumber: 10
    }, this);
  }
  function Total({
    label,
    value,
    children
  }) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "flush", align: "start", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: label }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 634,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Heading, { inline: true, children: value }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 637,
        columnNumber: 7
      }, this),
      children
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 633,
      columnNumber: 5
    }, this);
  }
  function SinceSave({
    change,
    text,
    same: same2
  }) {
    const rounded = change === null ? null : Math.round(change * 100) / 100;
    if (rounded === null) {
      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: "Nothing saved yet" }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 659,
        columnNumber: 7
      }, this);
    }
    const icon = rounded === 0 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Icon, { name: "checkCircle", color: "success", size: "sm", screenReaderText: "Saved:" }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 666,
      columnNumber: 7
    }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(UnsavedArrow, { up: rounded > 0 }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 668,
      columnNumber: 7
    }, this);
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "row", gap: "xs", align: "center", children: [
      icon,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: rounded === 0 ? same2 : `${text(Math.abs(rounded))} since the save` }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 673,
        columnNumber: 7
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 671,
      columnNumber: 5
    }, this);
  }
  function NoteMore({ note: note2, more }) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: [
      note2,
      more ? " " : null,
      more ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        Link,
        {
          href: "",
          preventDefault: true,
          variant: "dark",
          overlay: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tooltip, { placement: "bottom", children: more }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 693,
            columnNumber: 20
          }, this),
          children: "ⓘ"
        },
        void 0,
        false,
        {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 689,
          columnNumber: 9
        },
        this
      ) : null
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 685,
      columnNumber: 5
    }, this);
  }
  function UnsavedArrow({ up }) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      Icon,
      {
        name: up ? "upCarat" : "downCarat",
        color: "warning",
        size: "sm",
        screenReaderText: up ? "Up" : "Down"
      },
      void 0,
      false,
      {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 705,
        columnNumber: 5
      },
      this
    );
  }
  function KindStrip({
    view,
    savedView
  }) {
    const off = (of) => {
      var _a2;
      return ((_a2 = of.discount) == null ? void 0 : _a2.hours) ?? 0;
    };
    const cell = (key, name, hours, change) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "flush", children: [
      name,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "row", align: "center", gap: "xs", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: hours }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 734,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Move, { change }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 737,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 733,
        columnNumber: 7
      }, this)
    ] }, key, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 731,
      columnNumber: 5
    }, this);
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tile, { compact: true, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(AutoGrid, { columnWidth: 86, flexible: true, gap: "sm", children: [
      hoursKinds.map(
        (kind) => cell(
          kind,
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Figure, { kind, text: kindName[kind] }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 747,
            columnNumber: 13
          }, this),
          hoursText(view.totals[kind]),
          savedView ? view.totals[kind] - savedView.totals[kind] : null
        )
      ),
      cell(
        "discount",
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: view.discount ? `AI discount, ${view.discount.percent}%` : "AI discount" }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 754,
          columnNumber: 11
        }, this),
        view.discount ? `−${hoursText(view.discount.hours)}` : "0h",
        /* Less discount, more hours */
        savedView ? off(savedView) - off(view) : null
      )
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 743,
      columnNumber: 7
    }, this) }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 742,
      columnNumber: 5
    }, this);
  }
  function Move({ change }) {
    if (change === null) return null;
    const rounded = Math.round(change * 100) / 100;
    if (rounded === 0) {
      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: "—" }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 774,
        columnNumber: 7
      }, this);
    }
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tag, { variant: "warning", children: `${rounded > 0 ? "+" : "−"}${hoursText(Math.abs(rounded))}` }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 779,
      columnNumber: 10
    }, this);
  }
  function QuoteStep({
    view,
    savedView,
    deal,
    state,
    busy,
    disabled,
    onQuote,
    note: note2
  }) {
    const props = deal.properties;
    const currency = deal.currency;
    const preview = view ? dealPreview(view.code, deal) : null;
    const savedPreview = savedView ? dealPreview(savedView.code, deal) : null;
    const rate = number(props[dealProps.rate]);
    const extra = number(props[dealProps.extra]);
    const terms = [
      rate ? `${rate.toLocaleString("en-GB")}${currency ? ` ${currency}` : ""} an hour` : null,
      extra ? `${extra}% extra discount` : null
    ].filter((part) => part !== null);
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      StepBox,
      {
        step: 3,
        title: "Draft quote",
        message: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MessageTag, { state }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
          lineNumber: 820,
          columnNumber: 16
        }, this),
        figure: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          Total,
          {
            label: "Quote total",
            value: (preview == null ? void 0 : preview.ok) ? money(preview.total, currency, false) : "—",
            children: !preview ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: "No estimate yet" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 827,
              columnNumber: 13
            }, this) : !preview.ok ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: "Set the Hourly rate in the Quote tab" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 831,
              columnNumber: 13
            }, this) : note2 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: note2 }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
              lineNumber: 835,
              columnNumber: 13
            }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              SinceSave,
              {
                change: (savedPreview == null ? void 0 : savedPreview.ok) ? preview.total - savedPreview.total : null,
                text: (amount) => money(amount, currency, false),
                same: "Same total as the save"
              },
              void 0,
              false,
              {
                fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
                lineNumber: 839,
                columnNumber: 13
              },
              this
            )
          },
          void 0,
          false,
          {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 822,
            columnNumber: 9
          },
          this
        ),
        details: (
          /* The rate and the extra discount: on one row when the box is wide enough, else a line
             each. A no-break space after the comma, not a gap: a space wide, so the row fits a box
             of 300px, and at a line's end it shows nothing */
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "row", gap: "flush", wrap: "wrap", children: (terms.length > 0 ? terms : ["No rate yet"]).map((term, index, all) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: index < all.length - 1 ? `${term}, ` : term }, term, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 853,
            columnNumber: 13
          }, this)) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 851,
            columnNumber: 9
          }, this)
        ),
        buttons: (
          /* In a row: a button alone in a column would stretch to the box's width */
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "row", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Button, { size: "sm", disabled, onClick: onQuote, children: busy ? "Making the quote…" : "Create quote" }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 862,
            columnNumber: 11
          }, this) }, void 0, false, {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
            lineNumber: 861,
            columnNumber: 9
          }, this)
        )
      },
      void 0,
      false,
      {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 817,
        columnNumber: 5
      },
      this
    );
  }
  function PackageTag({ view }) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(WhyTag, { text: `${view.packageLabel} package`, why: view.packageReasons }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 873,
      columnNumber: 10
    }, this);
  }
  function WhyTag({ text, why }) {
    if (why.length === 0) return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tag, { children: text }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 883,
      columnNumber: 32
    }, this);
    const tip = /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tooltip, { placement: "bottom", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "flush", children: ["Why:", ...why.map((reason) => `• ${reason}`)].map((line) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, children: line }, line, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 888,
      columnNumber: 11
    }, this)) }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 886,
      columnNumber: 7
    }, this) }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 885,
      columnNumber: 5
    }, this);
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tag, { overlay: tip, children: `${text} ⓘ` }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 895,
      columnNumber: 10
    }, this);
  }
  function SetupButton({
    needed,
    onDone
  }) {
    const [busy, setBusy] = require$$0.useState(false);
    const run = async () => {
      setBusy(true);
      const result = await callFunction({ action: "setup" });
      setBusy(false);
      onDone(result);
    };
    return needed ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "row", gap: "sm", align: "center", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Button, { size: "sm", variant: "primary", disabled: busy, onClick: run, children: busy ? "Setting up…" : "Set up" }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 916,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { variant: "microcopy", children: "Makes the deal properties and the form the estimator saves through. Safe to run again." }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 919,
        columnNumber: 7
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 915,
      columnNumber: 5
    }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "row", gap: "xs", align: "center", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { variant: "microcopy", children: "App set up." }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 925,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Button, { size: "xs", variant: "secondary", disabled: busy, onClick: run, children: busy ? "Setting up…" : "Run setup again" }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
        lineNumber: 926,
        columnNumber: 7
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/shared.tsx",
      lineNumber: 924,
      columnNumber: 5
    }, this);
  }
  hubspot.extend(({ context, actions }) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(WindowCard, { context, actions }, void 0, false, {
    fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
    lineNumber: 55,
    columnNumber: 3
  }, void 0));
  function WindowCard({ context, actions }) {
    const deal = useDeal(actions);
    const dealId = String(context.crm.objectId);
    const [formId, setFormId] = require$$0.useState(null);
    const [busy, setBusy] = require$$0.useState("");
    const [result, setResult] = require$$0.useState(null);
    const [setupNeeded, setSetupNeeded] = require$$0.useState(false);
    const [tab, setTab] = require$$0.useState("quote");
    require$$0.useEffect(() => {
      void callFunction({ action: "prepare" }).then((answer) => {
        if (answer.ok && answer.formId) setFormId(answer.formId);
      });
    }, []);
    const props = deal.properties;
    const saved = props[dealProps.link];
    const view = require$$0.useMemo(() => saved ? estimateView(codeFromLink(saved)) : null, [saved]);
    const run = async (kind, parameters) => {
      setBusy(kind);
      const answer = await callFunction(parameters);
      setBusy("");
      setResult(answer);
      setSetupNeeded(!!answer.setupNeeded);
      if (answer.ok) await deal.refetch();
      return answer;
    };
    const openWindow = async () => {
      let form = formId;
      if (!form) {
        setBusy("open");
        const answer = await callFunction({ action: "prepare" });
        setBusy("");
        if (!answer.ok || !answer.formId) {
          setResult(answer);
          return;
        }
        form = answer.formId;
        setFormId(form);
      }
      const session = newSession();
      const query = new URLSearchParams({
        [windowParams.session]: session,
        [windowParams.deal]: dealId,
        [windowParams.portal]: String(context.portal.id),
        [windowParams.form]: form
      });
      const code = codeFromLink(saved);
      setResult(null);
      actions.openIframeModal(
        {
          uri: `${estimatorUrl}?${query.toString()}#${code}`,
          width: 1440,
          height: 960,
          title: "Website estimate",
          flush: true
        },
        () => {
          void run("read", { action: "window", dealId, session, formId: form ?? "" });
        }
      );
    };
    if (deal.isLoading) return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoadingSpinner, { label: "Reading the deal" }, void 0, false, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
      lineNumber: 127,
      columnNumber: 30
    }, this);
    const steps = stepStates({
      status: props[dealProps.status],
      quoteId: props[dealProps.quoteId],
      savedHours: view ? view.totalHours : null,
      changed: false
    });
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "sm", children: [
      view ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(KindStrip, { view, savedView: null }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
        lineNumber: 141,
        columnNumber: 15
      }, this) : null,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(StepRow, { children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          StepBox,
          {
            step: 1,
            title: "Estimate",
            message: view ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(PackageTag, { view }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
              lineNumber: 148,
              columnNumber: 27
            }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tag, { children: "No estimate yet" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
              lineNumber: 148,
              columnNumber: 56
            }, this),
            figure: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Total, { label: "Total hours", value: view ? hoursText(view.totalHours) : "—", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: view ? "Change it in the estimator" : "Make it in the estimator" }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
              lineNumber: 151,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
              lineNumber: 150,
              columnNumber: 13
            }, this),
            buttons: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "row", justify: "between", align: "center", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Button,
                {
                  size: "sm",
                  variant: "primary",
                  disabled: busy !== "",
                  onClick: () => void openWindow(),
                  children: busy === "open" ? "Opening…" : busy === "read" ? "Reading the save…" : "Open estimator"
                },
                void 0,
                false,
                {
                  fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
                  lineNumber: 158,
                  columnNumber: 15
                },
                this
              ),
              view ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { href: { url: view.link, external: true }, children: "Public estimator" }, void 0, false, {
                fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
                lineNumber: 171,
                columnNumber: 17
              }, this) : null
            ] }, void 0, true, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
              lineNumber: 157,
              columnNumber: 13
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
            lineNumber: 145,
            columnNumber: 9
          },
          this
        ),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          StepBox,
          {
            step: 2,
            title: "Save to deal",
            message: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MessageTag, { state: steps.save }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
              lineNumber: 179,
              columnNumber: 20
            }, this),
            figure: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Total, { label: "On the deal", value: view ? hoursText(view.totalHours) : "—", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(NoteMore, { note: steps.save.note, more: steps.save.more }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
              lineNumber: 182,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
              lineNumber: 181,
              columnNumber: 13
            }, this),
            buttons: (
              /* The save is the estimator's: its Save to deal button, in the window */
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Text, { inline: true, variant: "microcopy", children: "Save to deal in the estimator saves it here" }, void 0, false, {
                fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
                lineNumber: 187,
                columnNumber: 13
              }, this)
            )
          },
          void 0,
          false,
          {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
            lineNumber: 176,
            columnNumber: 9
          },
          this
        ),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          QuoteStep,
          {
            view,
            savedView: null,
            deal,
            state: steps.quote,
            busy: busy === "quote",
            disabled: busy !== "" || !saved,
            onQuote: () => void run("quote", { action: "quote", dealId }),
            note: "From the estimate on the deal"
          },
          void 0,
          false,
          {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
            lineNumber: 192,
            columnNumber: 9
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
        lineNumber: 144,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ResultAlert, { result }, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
        lineNumber: 203,
        columnNumber: 7
      }, this),
      view ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Flex, { direction: "column", gap: "flush", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          Tabs,
          {
            variant: "enclosed",
            selected: tab,
            onSelectedChange: (id) => setTab(id === "hours" ? "hours" : "quote"),
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tab, { tabId: "hours", title: "Hours" }, void 0, false, {
                fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
                lineNumber: 215,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Tab, { tabId: "quote", title: "Quote" }, void 0, false, {
                fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
                lineNumber: 216,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
            lineNumber: 210,
            columnNumber: 11
          },
          this
        ),
        tab === "hours" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Breakdown, { view }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
          lineNumber: 218,
          columnNumber: 30
        }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QuoteTab, { code: view.code, deal }, void 0, false, {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
          lineNumber: 218,
          columnNumber: 58
        }, this)
      ] }, void 0, true, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
        lineNumber: 209,
        columnNumber: 9
      }, this) : null,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Divider, {}, void 0, false, {
        fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
        lineNumber: 222,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        SetupButton,
        {
          needed: setupNeeded,
          onDone: (answer) => {
            setResult(answer);
            setSetupNeeded(!!answer.setupNeeded);
            if (answer.formId) setFormId(answer.formId);
          }
        },
        void 0,
        false,
        {
          fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
          lineNumber: 223,
          columnNumber: 7
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/Users/dmh/code/parcel.worktrees/hubspot-app__dwt/hubspot/src/app/cards/WindowCard.tsx",
      lineNumber: 138,
      columnNumber: 5
    }, this);
  }
})(React, RemoteUI);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiV2luZG93Q2FyZC5qcyIsInNvdXJjZXMiOlsiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL3JlYWN0L2Nqcy9yZWFjdC1qc3gtZGV2LXJ1bnRpbWUuZGV2ZWxvcG1lbnQuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvcmVhY3QvanN4LWRldi1ydW50aW1lLmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL0BodWJzcG90L3VpLWV4dGVuc2lvbnMvZGlzdC9pbnRlcm5hbC9nbG9iYWwtdXRpbHMuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2h1YnNwb3QuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2ludGVybmFsL2hvb2stdXRpbHMuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L3NoYXJlZC5zeW5jZWQvdHlwZXMvaHR0cC1yZXF1ZXN0cy5zeW5jZWQuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvcmVhY3QvY2pzL3JlYWN0LWpzeC1ydW50aW1lLmRldmVsb3BtZW50LmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL3JlYWN0L2pzeC1ydW50aW1lLmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL0BodWJzcG90L3VpLWV4dGVuc2lvbnMvZGlzdC9zaGFyZWQuc3luY2VkL3V0aWxzL3JlbW90ZS1jb21wb25lbnQtcmVnaXN0cnkuc3luY2VkLmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL0BodWJzcG90L3VpLWV4dGVuc2lvbnMvZGlzdC9zaGFyZWQuc3luY2VkL2NvbXBvbmVudFJlZ2lzdHJ5LnN5bmNlZC5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3Qvc2hhcmVkLnN5bmNlZC9fX2dlbmVyYXRlZF9fL3JlbW90ZUNvbXBvbmVudHMuZ2VuZXJhdGVkLnN5bmNlZC5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3Qvc2hhcmVkLnN5bmNlZC9yZW1vdGVDb21wb25lbnRzLnN5bmNlZC5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvaG9va3MvdXRpbHMvdXNlRmV0Y2hMaWZlY3ljbGUuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L3V0aWxzL3BhZ2luYXRpb24uanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2ludGVybmFsL2NyZWF0ZVBhZ2luYXRlZEhvb2suanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2hvb2tzL3V0aWxzL2ZldGNoQ3JtU2VhcmNoLmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL0BodWJzcG90L3VpLWV4dGVuc2lvbnMvZGlzdC9ob29rcy91c2VDcm1TZWFyY2guanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2ludGVybmFsL2NyZWF0ZVVucGFnaW5hdGVkSG9vay5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvaW50ZXJuYWwvZmV0Y2hGcm9tV29ya2VyLmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL0BodWJzcG90L3VpLWV4dGVuc2lvbnMvZGlzdC9pbnRlcm5hbC9yZWNvcmRQcm9wZXJ0aWVzUmVzcG9uc2UuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2hvb2tzL3V0aWxzL2ZldGNoUmVjb3JkUHJvcGVydGllcy5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvaG9va3MvdXNlUmVjb3JkUHJvcGVydGllcy5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvaW50ZXJuYWwvcmVjb3JkQXNzb2NpYXRpb25zUmVzcG9uc2UuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2hvb2tzL3V0aWxzL2ZldGNoUmVjb3JkQXNzb2NpYXRpb25zLmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL0BodWJzcG90L3VpLWV4dGVuc2lvbnMvZGlzdC9ob29rcy91c2VSZWNvcmRBc3NvY2lhdGlvbnMuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2ludGVybmFsL3JlY29yZFNlYXJjaFJlc3BvbnNlLmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL0BodWJzcG90L3VpLWV4dGVuc2lvbnMvZGlzdC9ob29rcy91dGlscy9mZXRjaFJlY29yZFNlYXJjaC5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvaG9va3MvdXNlUmVjb3JkU2VhcmNoLmpzIiwiLi4vY2FyZHMvZ2VuZXJhdGVkL2VuZ2luZS5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvY3JtL3V0aWxzL2ZldGNoQ3JtUHJvcGVydGllcy5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvY3JtL2hvb2tzL3VzZUNybVByb3BlcnRpZXMuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2NybS91dGlscy9mZXRjaEFzc29jaWF0aW9ucy5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvY3JtL2hvb2tzL3VzZUFzc29jaWF0aW9ucy5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvY3JtL3V0aWxzL2ZldGNoUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudC5qcyIsIi4uL2NhcmRzL25vZGVfbW9kdWxlcy9AaHVic3BvdC91aS1leHRlbnNpb25zL2Rpc3QvY3JtL2hvb2tzL3VzZVJlY29yZEFzc29jaWF0aW9uc0N1cnJlbnQuanMiLCIuLi9jYXJkcy9ub2RlX21vZHVsZXMvQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9kaXN0L2NybS91dGlscy9mZXRjaFJlY29yZFByb3BlcnRpZXNDdXJyZW50LmpzIiwiLi4vY2FyZHMvbm9kZV9tb2R1bGVzL0BodWJzcG90L3VpLWV4dGVuc2lvbnMvZGlzdC9jcm0vaG9va3MvdXNlUmVjb3JkUHJvcGVydGllc0N1cnJlbnQuanMiLCIuLi9jYXJkcy9zaGFyZWQudHN4IiwiLi4vY2FyZHMvV2luZG93Q2FyZC50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiBAbGljZW5zZSBSZWFjdFxuICogcmVhY3QtanN4LWRldi1ydW50aW1lLmRldmVsb3BtZW50LmpzXG4gKlxuICogQ29weXJpZ2h0IChjKSBGYWNlYm9vaywgSW5jLiBhbmQgaXRzIGFmZmlsaWF0ZXMuXG4gKlxuICogVGhpcyBzb3VyY2UgY29kZSBpcyBsaWNlbnNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UgZm91bmQgaW4gdGhlXG4gKiBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG4gKi9cblxuJ3VzZSBzdHJpY3QnO1xuXG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSB7XG4gIChmdW5jdGlvbigpIHtcbid1c2Ugc3RyaWN0JztcblxudmFyIFJlYWN0ID0gcmVxdWlyZSgncmVhY3QnKTtcblxuLy8gQVRURU5USU9OXG4vLyBXaGVuIGFkZGluZyBuZXcgc3ltYm9scyB0byB0aGlzIGZpbGUsXG4vLyBQbGVhc2UgY29uc2lkZXIgYWxzbyBhZGRpbmcgdG8gJ3JlYWN0LWRldnRvb2xzLXNoYXJlZC9zcmMvYmFja2VuZC9SZWFjdFN5bWJvbHMnXG4vLyBUaGUgU3ltYm9sIHVzZWQgdG8gdGFnIHRoZSBSZWFjdEVsZW1lbnQtbGlrZSB0eXBlcy5cbnZhciBSRUFDVF9FTEVNRU5UX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5lbGVtZW50Jyk7XG52YXIgUkVBQ1RfUE9SVEFMX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5wb3J0YWwnKTtcbnZhciBSRUFDVF9GUkFHTUVOVF9UWVBFID0gU3ltYm9sLmZvcigncmVhY3QuZnJhZ21lbnQnKTtcbnZhciBSRUFDVF9TVFJJQ1RfTU9ERV9UWVBFID0gU3ltYm9sLmZvcigncmVhY3Quc3RyaWN0X21vZGUnKTtcbnZhciBSRUFDVF9QUk9GSUxFUl9UWVBFID0gU3ltYm9sLmZvcigncmVhY3QucHJvZmlsZXInKTtcbnZhciBSRUFDVF9QUk9WSURFUl9UWVBFID0gU3ltYm9sLmZvcigncmVhY3QucHJvdmlkZXInKTtcbnZhciBSRUFDVF9DT05URVhUX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5jb250ZXh0Jyk7XG52YXIgUkVBQ1RfRk9SV0FSRF9SRUZfVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0LmZvcndhcmRfcmVmJyk7XG52YXIgUkVBQ1RfU1VTUEVOU0VfVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0LnN1c3BlbnNlJyk7XG52YXIgUkVBQ1RfU1VTUEVOU0VfTElTVF9UWVBFID0gU3ltYm9sLmZvcigncmVhY3Quc3VzcGVuc2VfbGlzdCcpO1xudmFyIFJFQUNUX01FTU9fVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0Lm1lbW8nKTtcbnZhciBSRUFDVF9MQVpZX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5sYXp5Jyk7XG52YXIgUkVBQ1RfT0ZGU0NSRUVOX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5vZmZzY3JlZW4nKTtcbnZhciBNQVlCRV9JVEVSQVRPUl9TWU1CT0wgPSBTeW1ib2wuaXRlcmF0b3I7XG52YXIgRkFVWF9JVEVSQVRPUl9TWU1CT0wgPSAnQEBpdGVyYXRvcic7XG5mdW5jdGlvbiBnZXRJdGVyYXRvckZuKG1heWJlSXRlcmFibGUpIHtcbiAgaWYgKG1heWJlSXRlcmFibGUgPT09IG51bGwgfHwgdHlwZW9mIG1heWJlSXRlcmFibGUgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICB2YXIgbWF5YmVJdGVyYXRvciA9IE1BWUJFX0lURVJBVE9SX1NZTUJPTCAmJiBtYXliZUl0ZXJhYmxlW01BWUJFX0lURVJBVE9SX1NZTUJPTF0gfHwgbWF5YmVJdGVyYWJsZVtGQVVYX0lURVJBVE9SX1NZTUJPTF07XG5cbiAgaWYgKHR5cGVvZiBtYXliZUl0ZXJhdG9yID09PSAnZnVuY3Rpb24nKSB7XG4gICAgcmV0dXJuIG1heWJlSXRlcmF0b3I7XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxudmFyIFJlYWN0U2hhcmVkSW50ZXJuYWxzID0gUmVhY3QuX19TRUNSRVRfSU5URVJOQUxTX0RPX05PVF9VU0VfT1JfWU9VX1dJTExfQkVfRklSRUQ7XG5cbmZ1bmN0aW9uIGVycm9yKGZvcm1hdCkge1xuICB7XG4gICAge1xuICAgICAgZm9yICh2YXIgX2xlbjIgPSBhcmd1bWVudHMubGVuZ3RoLCBhcmdzID0gbmV3IEFycmF5KF9sZW4yID4gMSA/IF9sZW4yIC0gMSA6IDApLCBfa2V5MiA9IDE7IF9rZXkyIDwgX2xlbjI7IF9rZXkyKyspIHtcbiAgICAgICAgYXJnc1tfa2V5MiAtIDFdID0gYXJndW1lbnRzW19rZXkyXTtcbiAgICAgIH1cblxuICAgICAgcHJpbnRXYXJuaW5nKCdlcnJvcicsIGZvcm1hdCwgYXJncyk7XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHByaW50V2FybmluZyhsZXZlbCwgZm9ybWF0LCBhcmdzKSB7XG4gIC8vIFdoZW4gY2hhbmdpbmcgdGhpcyBsb2dpYywgeW91IG1pZ2h0IHdhbnQgdG8gYWxzb1xuICAvLyB1cGRhdGUgY29uc29sZVdpdGhTdGFja0Rldi53d3cuanMgYXMgd2VsbC5cbiAge1xuICAgIHZhciBSZWFjdERlYnVnQ3VycmVudEZyYW1lID0gUmVhY3RTaGFyZWRJbnRlcm5hbHMuUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZTtcbiAgICB2YXIgc3RhY2sgPSBSZWFjdERlYnVnQ3VycmVudEZyYW1lLmdldFN0YWNrQWRkZW5kdW0oKTtcblxuICAgIGlmIChzdGFjayAhPT0gJycpIHtcbiAgICAgIGZvcm1hdCArPSAnJXMnO1xuICAgICAgYXJncyA9IGFyZ3MuY29uY2F0KFtzdGFja10pO1xuICAgIH0gLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHJlYWN0LWludGVybmFsL3NhZmUtc3RyaW5nLWNvZXJjaW9uXG5cblxuICAgIHZhciBhcmdzV2l0aEZvcm1hdCA9IGFyZ3MubWFwKGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgICByZXR1cm4gU3RyaW5nKGl0ZW0pO1xuICAgIH0pOyAvLyBDYXJlZnVsOiBSTiBjdXJyZW50bHkgZGVwZW5kcyBvbiB0aGlzIHByZWZpeFxuXG4gICAgYXJnc1dpdGhGb3JtYXQudW5zaGlmdCgnV2FybmluZzogJyArIGZvcm1hdCk7IC8vIFdlIGludGVudGlvbmFsbHkgZG9uJ3QgdXNlIHNwcmVhZCAob3IgLmFwcGx5KSBkaXJlY3RseSBiZWNhdXNlIGl0XG4gICAgLy8gYnJlYWtzIElFOTogaHR0cHM6Ly9naXRodWIuY29tL2ZhY2Vib29rL3JlYWN0L2lzc3Vlcy8xMzYxMFxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1pbnRlcm5hbC9uby1wcm9kdWN0aW9uLWxvZ2dpbmdcblxuICAgIEZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5jYWxsKGNvbnNvbGVbbGV2ZWxdLCBjb25zb2xlLCBhcmdzV2l0aEZvcm1hdCk7XG4gIH1cbn1cblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxudmFyIGVuYWJsZVNjb3BlQVBJID0gZmFsc2U7IC8vIEV4cGVyaW1lbnRhbCBDcmVhdGUgRXZlbnQgSGFuZGxlIEFQSS5cbnZhciBlbmFibGVDYWNoZUVsZW1lbnQgPSBmYWxzZTtcbnZhciBlbmFibGVUcmFuc2l0aW9uVHJhY2luZyA9IGZhbHNlOyAvLyBObyBrbm93biBidWdzLCBidXQgbmVlZHMgcGVyZm9ybWFuY2UgdGVzdGluZ1xuXG52YXIgZW5hYmxlTGVnYWN5SGlkZGVuID0gZmFsc2U7IC8vIEVuYWJsZXMgdW5zdGFibGVfYXZvaWRUaGlzRmFsbGJhY2sgZmVhdHVyZSBpbiBGaWJlclxuLy8gc3R1ZmYuIEludGVuZGVkIHRvIGVuYWJsZSBSZWFjdCBjb3JlIG1lbWJlcnMgdG8gbW9yZSBlYXNpbHkgZGVidWcgc2NoZWR1bGluZ1xuLy8gaXNzdWVzIGluIERFViBidWlsZHMuXG5cbnZhciBlbmFibGVEZWJ1Z1RyYWNpbmcgPSBmYWxzZTsgLy8gVHJhY2sgd2hpY2ggRmliZXIocykgc2NoZWR1bGUgcmVuZGVyIHdvcmsuXG5cbnZhciBSRUFDVF9NT0RVTEVfUkVGRVJFTkNFO1xuXG57XG4gIFJFQUNUX01PRFVMRV9SRUZFUkVOQ0UgPSBTeW1ib2wuZm9yKCdyZWFjdC5tb2R1bGUucmVmZXJlbmNlJyk7XG59XG5cbmZ1bmN0aW9uIGlzVmFsaWRFbGVtZW50VHlwZSh0eXBlKSB7XG4gIGlmICh0eXBlb2YgdHlwZSA9PT0gJ3N0cmluZycgfHwgdHlwZW9mIHR5cGUgPT09ICdmdW5jdGlvbicpIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSAvLyBOb3RlOiB0eXBlb2YgbWlnaHQgYmUgb3RoZXIgdGhhbiAnc3ltYm9sJyBvciAnbnVtYmVyJyAoZS5nLiBpZiBpdCdzIGEgcG9seWZpbGwpLlxuXG5cbiAgaWYgKHR5cGUgPT09IFJFQUNUX0ZSQUdNRU5UX1RZUEUgfHwgdHlwZSA9PT0gUkVBQ1RfUFJPRklMRVJfVFlQRSB8fCBlbmFibGVEZWJ1Z1RyYWNpbmcgIHx8IHR5cGUgPT09IFJFQUNUX1NUUklDVF9NT0RFX1RZUEUgfHwgdHlwZSA9PT0gUkVBQ1RfU1VTUEVOU0VfVFlQRSB8fCB0eXBlID09PSBSRUFDVF9TVVNQRU5TRV9MSVNUX1RZUEUgfHwgZW5hYmxlTGVnYWN5SGlkZGVuICB8fCB0eXBlID09PSBSRUFDVF9PRkZTQ1JFRU5fVFlQRSB8fCBlbmFibGVTY29wZUFQSSAgfHwgZW5hYmxlQ2FjaGVFbGVtZW50ICB8fCBlbmFibGVUcmFuc2l0aW9uVHJhY2luZyApIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGlmICh0eXBlb2YgdHlwZSA9PT0gJ29iamVjdCcgJiYgdHlwZSAhPT0gbnVsbCkge1xuICAgIGlmICh0eXBlLiQkdHlwZW9mID09PSBSRUFDVF9MQVpZX1RZUEUgfHwgdHlwZS4kJHR5cGVvZiA9PT0gUkVBQ1RfTUVNT19UWVBFIHx8IHR5cGUuJCR0eXBlb2YgPT09IFJFQUNUX1BST1ZJREVSX1RZUEUgfHwgdHlwZS4kJHR5cGVvZiA9PT0gUkVBQ1RfQ09OVEVYVF9UWVBFIHx8IHR5cGUuJCR0eXBlb2YgPT09IFJFQUNUX0ZPUldBUkRfUkVGX1RZUEUgfHwgLy8gVGhpcyBuZWVkcyB0byBpbmNsdWRlIGFsbCBwb3NzaWJsZSBtb2R1bGUgcmVmZXJlbmNlIG9iamVjdFxuICAgIC8vIHR5cGVzIHN1cHBvcnRlZCBieSBhbnkgRmxpZ2h0IGNvbmZpZ3VyYXRpb24gYW55d2hlcmUgc2luY2VcbiAgICAvLyB3ZSBkb24ndCBrbm93IHdoaWNoIEZsaWdodCBidWlsZCB0aGlzIHdpbGwgZW5kIHVwIGJlaW5nIHVzZWRcbiAgICAvLyB3aXRoLlxuICAgIHR5cGUuJCR0eXBlb2YgPT09IFJFQUNUX01PRFVMRV9SRUZFUkVOQ0UgfHwgdHlwZS5nZXRNb2R1bGVJZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGdldFdyYXBwZWROYW1lKG91dGVyVHlwZSwgaW5uZXJUeXBlLCB3cmFwcGVyTmFtZSkge1xuICB2YXIgZGlzcGxheU5hbWUgPSBvdXRlclR5cGUuZGlzcGxheU5hbWU7XG5cbiAgaWYgKGRpc3BsYXlOYW1lKSB7XG4gICAgcmV0dXJuIGRpc3BsYXlOYW1lO1xuICB9XG5cbiAgdmFyIGZ1bmN0aW9uTmFtZSA9IGlubmVyVHlwZS5kaXNwbGF5TmFtZSB8fCBpbm5lclR5cGUubmFtZSB8fCAnJztcbiAgcmV0dXJuIGZ1bmN0aW9uTmFtZSAhPT0gJycgPyB3cmFwcGVyTmFtZSArIFwiKFwiICsgZnVuY3Rpb25OYW1lICsgXCIpXCIgOiB3cmFwcGVyTmFtZTtcbn0gLy8gS2VlcCBpbiBzeW5jIHdpdGggcmVhY3QtcmVjb25jaWxlci9nZXRDb21wb25lbnROYW1lRnJvbUZpYmVyXG5cblxuZnVuY3Rpb24gZ2V0Q29udGV4dE5hbWUodHlwZSkge1xuICByZXR1cm4gdHlwZS5kaXNwbGF5TmFtZSB8fCAnQ29udGV4dCc7XG59IC8vIE5vdGUgdGhhdCB0aGUgcmVjb25jaWxlciBwYWNrYWdlIHNob3VsZCBnZW5lcmFsbHkgcHJlZmVyIHRvIHVzZSBnZXRDb21wb25lbnROYW1lRnJvbUZpYmVyKCkgaW5zdGVhZC5cblxuXG5mdW5jdGlvbiBnZXRDb21wb25lbnROYW1lRnJvbVR5cGUodHlwZSkge1xuICBpZiAodHlwZSA9PSBudWxsKSB7XG4gICAgLy8gSG9zdCByb290LCB0ZXh0IG5vZGUgb3IganVzdCBpbnZhbGlkIHR5cGUuXG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICB7XG4gICAgaWYgKHR5cGVvZiB0eXBlLnRhZyA9PT0gJ251bWJlcicpIHtcbiAgICAgIGVycm9yKCdSZWNlaXZlZCBhbiB1bmV4cGVjdGVkIG9iamVjdCBpbiBnZXRDb21wb25lbnROYW1lRnJvbVR5cGUoKS4gJyArICdUaGlzIGlzIGxpa2VseSBhIGJ1ZyBpbiBSZWFjdC4gUGxlYXNlIGZpbGUgYW4gaXNzdWUuJyk7XG4gICAgfVxuICB9XG5cbiAgaWYgKHR5cGVvZiB0eXBlID09PSAnZnVuY3Rpb24nKSB7XG4gICAgcmV0dXJuIHR5cGUuZGlzcGxheU5hbWUgfHwgdHlwZS5uYW1lIHx8IG51bGw7XG4gIH1cblxuICBpZiAodHlwZW9mIHR5cGUgPT09ICdzdHJpbmcnKSB7XG4gICAgcmV0dXJuIHR5cGU7XG4gIH1cblxuICBzd2l0Y2ggKHR5cGUpIHtcbiAgICBjYXNlIFJFQUNUX0ZSQUdNRU5UX1RZUEU6XG4gICAgICByZXR1cm4gJ0ZyYWdtZW50JztcblxuICAgIGNhc2UgUkVBQ1RfUE9SVEFMX1RZUEU6XG4gICAgICByZXR1cm4gJ1BvcnRhbCc7XG5cbiAgICBjYXNlIFJFQUNUX1BST0ZJTEVSX1RZUEU6XG4gICAgICByZXR1cm4gJ1Byb2ZpbGVyJztcblxuICAgIGNhc2UgUkVBQ1RfU1RSSUNUX01PREVfVFlQRTpcbiAgICAgIHJldHVybiAnU3RyaWN0TW9kZSc7XG5cbiAgICBjYXNlIFJFQUNUX1NVU1BFTlNFX1RZUEU6XG4gICAgICByZXR1cm4gJ1N1c3BlbnNlJztcblxuICAgIGNhc2UgUkVBQ1RfU1VTUEVOU0VfTElTVF9UWVBFOlxuICAgICAgcmV0dXJuICdTdXNwZW5zZUxpc3QnO1xuXG4gIH1cblxuICBpZiAodHlwZW9mIHR5cGUgPT09ICdvYmplY3QnKSB7XG4gICAgc3dpdGNoICh0eXBlLiQkdHlwZW9mKSB7XG4gICAgICBjYXNlIFJFQUNUX0NPTlRFWFRfVFlQRTpcbiAgICAgICAgdmFyIGNvbnRleHQgPSB0eXBlO1xuICAgICAgICByZXR1cm4gZ2V0Q29udGV4dE5hbWUoY29udGV4dCkgKyAnLkNvbnN1bWVyJztcblxuICAgICAgY2FzZSBSRUFDVF9QUk9WSURFUl9UWVBFOlxuICAgICAgICB2YXIgcHJvdmlkZXIgPSB0eXBlO1xuICAgICAgICByZXR1cm4gZ2V0Q29udGV4dE5hbWUocHJvdmlkZXIuX2NvbnRleHQpICsgJy5Qcm92aWRlcic7XG5cbiAgICAgIGNhc2UgUkVBQ1RfRk9SV0FSRF9SRUZfVFlQRTpcbiAgICAgICAgcmV0dXJuIGdldFdyYXBwZWROYW1lKHR5cGUsIHR5cGUucmVuZGVyLCAnRm9yd2FyZFJlZicpO1xuXG4gICAgICBjYXNlIFJFQUNUX01FTU9fVFlQRTpcbiAgICAgICAgdmFyIG91dGVyTmFtZSA9IHR5cGUuZGlzcGxheU5hbWUgfHwgbnVsbDtcblxuICAgICAgICBpZiAob3V0ZXJOYW1lICE9PSBudWxsKSB7XG4gICAgICAgICAgcmV0dXJuIG91dGVyTmFtZTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBnZXRDb21wb25lbnROYW1lRnJvbVR5cGUodHlwZS50eXBlKSB8fCAnTWVtbyc7XG5cbiAgICAgIGNhc2UgUkVBQ1RfTEFaWV9UWVBFOlxuICAgICAgICB7XG4gICAgICAgICAgdmFyIGxhenlDb21wb25lbnQgPSB0eXBlO1xuICAgICAgICAgIHZhciBwYXlsb2FkID0gbGF6eUNvbXBvbmVudC5fcGF5bG9hZDtcbiAgICAgICAgICB2YXIgaW5pdCA9IGxhenlDb21wb25lbnQuX2luaXQ7XG5cbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgcmV0dXJuIGdldENvbXBvbmVudE5hbWVGcm9tVHlwZShpbml0KHBheWxvYWQpKTtcbiAgICAgICAgICB9IGNhdGNoICh4KSB7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWZhbGx0aHJvdWdoXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIG51bGw7XG59XG5cbnZhciBhc3NpZ24gPSBPYmplY3QuYXNzaWduO1xuXG4vLyBIZWxwZXJzIHRvIHBhdGNoIGNvbnNvbGUubG9ncyB0byBhdm9pZCBsb2dnaW5nIGR1cmluZyBzaWRlLWVmZmVjdCBmcmVlXG4vLyByZXBsYXlpbmcgb24gcmVuZGVyIGZ1bmN0aW9uLiBUaGlzIGN1cnJlbnRseSBvbmx5IHBhdGNoZXMgdGhlIG9iamVjdFxuLy8gbGF6aWx5IHdoaWNoIHdvbid0IGNvdmVyIGlmIHRoZSBsb2cgZnVuY3Rpb24gd2FzIGV4dHJhY3RlZCBlYWdlcmx5LlxuLy8gV2UgY291bGQgYWxzbyBlYWdlcmx5IHBhdGNoIHRoZSBtZXRob2QuXG52YXIgZGlzYWJsZWREZXB0aCA9IDA7XG52YXIgcHJldkxvZztcbnZhciBwcmV2SW5mbztcbnZhciBwcmV2V2FybjtcbnZhciBwcmV2RXJyb3I7XG52YXIgcHJldkdyb3VwO1xudmFyIHByZXZHcm91cENvbGxhcHNlZDtcbnZhciBwcmV2R3JvdXBFbmQ7XG5cbmZ1bmN0aW9uIGRpc2FibGVkTG9nKCkge31cblxuZGlzYWJsZWRMb2cuX19yZWFjdERpc2FibGVkTG9nID0gdHJ1ZTtcbmZ1bmN0aW9uIGRpc2FibGVMb2dzKCkge1xuICB7XG4gICAgaWYgKGRpc2FibGVkRGVwdGggPT09IDApIHtcbiAgICAgIC8qIGVzbGludC1kaXNhYmxlIHJlYWN0LWludGVybmFsL25vLXByb2R1Y3Rpb24tbG9nZ2luZyAqL1xuICAgICAgcHJldkxvZyA9IGNvbnNvbGUubG9nO1xuICAgICAgcHJldkluZm8gPSBjb25zb2xlLmluZm87XG4gICAgICBwcmV2V2FybiA9IGNvbnNvbGUud2FybjtcbiAgICAgIHByZXZFcnJvciA9IGNvbnNvbGUuZXJyb3I7XG4gICAgICBwcmV2R3JvdXAgPSBjb25zb2xlLmdyb3VwO1xuICAgICAgcHJldkdyb3VwQ29sbGFwc2VkID0gY29uc29sZS5ncm91cENvbGxhcHNlZDtcbiAgICAgIHByZXZHcm91cEVuZCA9IGNvbnNvbGUuZ3JvdXBFbmQ7IC8vIGh0dHBzOi8vZ2l0aHViLmNvbS9mYWNlYm9vay9yZWFjdC9pc3N1ZXMvMTkwOTlcblxuICAgICAgdmFyIHByb3BzID0ge1xuICAgICAgICBjb25maWd1cmFibGU6IHRydWUsXG4gICAgICAgIGVudW1lcmFibGU6IHRydWUsXG4gICAgICAgIHZhbHVlOiBkaXNhYmxlZExvZyxcbiAgICAgICAgd3JpdGFibGU6IHRydWVcbiAgICAgIH07IC8vICRGbG93Rml4TWUgRmxvdyB0aGlua3MgY29uc29sZSBpcyBpbW11dGFibGUuXG5cbiAgICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0aWVzKGNvbnNvbGUsIHtcbiAgICAgICAgaW5mbzogcHJvcHMsXG4gICAgICAgIGxvZzogcHJvcHMsXG4gICAgICAgIHdhcm46IHByb3BzLFxuICAgICAgICBlcnJvcjogcHJvcHMsXG4gICAgICAgIGdyb3VwOiBwcm9wcyxcbiAgICAgICAgZ3JvdXBDb2xsYXBzZWQ6IHByb3BzLFxuICAgICAgICBncm91cEVuZDogcHJvcHNcbiAgICAgIH0pO1xuICAgICAgLyogZXNsaW50LWVuYWJsZSByZWFjdC1pbnRlcm5hbC9uby1wcm9kdWN0aW9uLWxvZ2dpbmcgKi9cbiAgICB9XG5cbiAgICBkaXNhYmxlZERlcHRoKys7XG4gIH1cbn1cbmZ1bmN0aW9uIHJlZW5hYmxlTG9ncygpIHtcbiAge1xuICAgIGRpc2FibGVkRGVwdGgtLTtcblxuICAgIGlmIChkaXNhYmxlZERlcHRoID09PSAwKSB7XG4gICAgICAvKiBlc2xpbnQtZGlzYWJsZSByZWFjdC1pbnRlcm5hbC9uby1wcm9kdWN0aW9uLWxvZ2dpbmcgKi9cbiAgICAgIHZhciBwcm9wcyA9IHtcbiAgICAgICAgY29uZmlndXJhYmxlOiB0cnVlLFxuICAgICAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgICAgICB3cml0YWJsZTogdHJ1ZVxuICAgICAgfTsgLy8gJEZsb3dGaXhNZSBGbG93IHRoaW5rcyBjb25zb2xlIGlzIGltbXV0YWJsZS5cblxuICAgICAgT2JqZWN0LmRlZmluZVByb3BlcnRpZXMoY29uc29sZSwge1xuICAgICAgICBsb2c6IGFzc2lnbih7fSwgcHJvcHMsIHtcbiAgICAgICAgICB2YWx1ZTogcHJldkxvZ1xuICAgICAgICB9KSxcbiAgICAgICAgaW5mbzogYXNzaWduKHt9LCBwcm9wcywge1xuICAgICAgICAgIHZhbHVlOiBwcmV2SW5mb1xuICAgICAgICB9KSxcbiAgICAgICAgd2FybjogYXNzaWduKHt9LCBwcm9wcywge1xuICAgICAgICAgIHZhbHVlOiBwcmV2V2FyblxuICAgICAgICB9KSxcbiAgICAgICAgZXJyb3I6IGFzc2lnbih7fSwgcHJvcHMsIHtcbiAgICAgICAgICB2YWx1ZTogcHJldkVycm9yXG4gICAgICAgIH0pLFxuICAgICAgICBncm91cDogYXNzaWduKHt9LCBwcm9wcywge1xuICAgICAgICAgIHZhbHVlOiBwcmV2R3JvdXBcbiAgICAgICAgfSksXG4gICAgICAgIGdyb3VwQ29sbGFwc2VkOiBhc3NpZ24oe30sIHByb3BzLCB7XG4gICAgICAgICAgdmFsdWU6IHByZXZHcm91cENvbGxhcHNlZFxuICAgICAgICB9KSxcbiAgICAgICAgZ3JvdXBFbmQ6IGFzc2lnbih7fSwgcHJvcHMsIHtcbiAgICAgICAgICB2YWx1ZTogcHJldkdyb3VwRW5kXG4gICAgICAgIH0pXG4gICAgICB9KTtcbiAgICAgIC8qIGVzbGludC1lbmFibGUgcmVhY3QtaW50ZXJuYWwvbm8tcHJvZHVjdGlvbi1sb2dnaW5nICovXG4gICAgfVxuXG4gICAgaWYgKGRpc2FibGVkRGVwdGggPCAwKSB7XG4gICAgICBlcnJvcignZGlzYWJsZWREZXB0aCBmZWxsIGJlbG93IHplcm8uICcgKyAnVGhpcyBpcyBhIGJ1ZyBpbiBSZWFjdC4gUGxlYXNlIGZpbGUgYW4gaXNzdWUuJyk7XG4gICAgfVxuICB9XG59XG5cbnZhciBSZWFjdEN1cnJlbnREaXNwYXRjaGVyID0gUmVhY3RTaGFyZWRJbnRlcm5hbHMuUmVhY3RDdXJyZW50RGlzcGF0Y2hlcjtcbnZhciBwcmVmaXg7XG5mdW5jdGlvbiBkZXNjcmliZUJ1aWx0SW5Db21wb25lbnRGcmFtZShuYW1lLCBzb3VyY2UsIG93bmVyRm4pIHtcbiAge1xuICAgIGlmIChwcmVmaXggPT09IHVuZGVmaW5lZCkge1xuICAgICAgLy8gRXh0cmFjdCB0aGUgVk0gc3BlY2lmaWMgcHJlZml4IHVzZWQgYnkgZWFjaCBsaW5lLlxuICAgICAgdHJ5IHtcbiAgICAgICAgdGhyb3cgRXJyb3IoKTtcbiAgICAgIH0gY2F0Y2ggKHgpIHtcbiAgICAgICAgdmFyIG1hdGNoID0geC5zdGFjay50cmltKCkubWF0Y2goL1xcbiggKihhdCApPykvKTtcbiAgICAgICAgcHJlZml4ID0gbWF0Y2ggJiYgbWF0Y2hbMV0gfHwgJyc7XG4gICAgICB9XG4gICAgfSAvLyBXZSB1c2UgdGhlIHByZWZpeCB0byBlbnN1cmUgb3VyIHN0YWNrcyBsaW5lIHVwIHdpdGggbmF0aXZlIHN0YWNrIGZyYW1lcy5cblxuXG4gICAgcmV0dXJuICdcXG4nICsgcHJlZml4ICsgbmFtZTtcbiAgfVxufVxudmFyIHJlZW50cnkgPSBmYWxzZTtcbnZhciBjb21wb25lbnRGcmFtZUNhY2hlO1xuXG57XG4gIHZhciBQb3NzaWJseVdlYWtNYXAgPSB0eXBlb2YgV2Vha01hcCA9PT0gJ2Z1bmN0aW9uJyA/IFdlYWtNYXAgOiBNYXA7XG4gIGNvbXBvbmVudEZyYW1lQ2FjaGUgPSBuZXcgUG9zc2libHlXZWFrTWFwKCk7XG59XG5cbmZ1bmN0aW9uIGRlc2NyaWJlTmF0aXZlQ29tcG9uZW50RnJhbWUoZm4sIGNvbnN0cnVjdCkge1xuICAvLyBJZiBzb21ldGhpbmcgYXNrZWQgZm9yIGEgc3RhY2sgaW5zaWRlIGEgZmFrZSByZW5kZXIsIGl0IHNob3VsZCBnZXQgaWdub3JlZC5cbiAgaWYgKCAhZm4gfHwgcmVlbnRyeSkge1xuICAgIHJldHVybiAnJztcbiAgfVxuXG4gIHtcbiAgICB2YXIgZnJhbWUgPSBjb21wb25lbnRGcmFtZUNhY2hlLmdldChmbik7XG5cbiAgICBpZiAoZnJhbWUgIT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuIGZyYW1lO1xuICAgIH1cbiAgfVxuXG4gIHZhciBjb250cm9sO1xuICByZWVudHJ5ID0gdHJ1ZTtcbiAgdmFyIHByZXZpb3VzUHJlcGFyZVN0YWNrVHJhY2UgPSBFcnJvci5wcmVwYXJlU3RhY2tUcmFjZTsgLy8gJEZsb3dGaXhNZSBJdCBkb2VzIGFjY2VwdCB1bmRlZmluZWQuXG5cbiAgRXJyb3IucHJlcGFyZVN0YWNrVHJhY2UgPSB1bmRlZmluZWQ7XG4gIHZhciBwcmV2aW91c0Rpc3BhdGNoZXI7XG5cbiAge1xuICAgIHByZXZpb3VzRGlzcGF0Y2hlciA9IFJlYWN0Q3VycmVudERpc3BhdGNoZXIuY3VycmVudDsgLy8gU2V0IHRoZSBkaXNwYXRjaGVyIGluIERFViBiZWNhdXNlIHRoaXMgbWlnaHQgYmUgY2FsbCBpbiB0aGUgcmVuZGVyIGZ1bmN0aW9uXG4gICAgLy8gZm9yIHdhcm5pbmdzLlxuXG4gICAgUmVhY3RDdXJyZW50RGlzcGF0Y2hlci5jdXJyZW50ID0gbnVsbDtcbiAgICBkaXNhYmxlTG9ncygpO1xuICB9XG5cbiAgdHJ5IHtcbiAgICAvLyBUaGlzIHNob3VsZCB0aHJvdy5cbiAgICBpZiAoY29uc3RydWN0KSB7XG4gICAgICAvLyBTb21ldGhpbmcgc2hvdWxkIGJlIHNldHRpbmcgdGhlIHByb3BzIGluIHRoZSBjb25zdHJ1Y3Rvci5cbiAgICAgIHZhciBGYWtlID0gZnVuY3Rpb24gKCkge1xuICAgICAgICB0aHJvdyBFcnJvcigpO1xuICAgICAgfTsgLy8gJEZsb3dGaXhNZVxuXG5cbiAgICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShGYWtlLnByb3RvdHlwZSwgJ3Byb3BzJywge1xuICAgICAgICBzZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAvLyBXZSB1c2UgYSB0aHJvd2luZyBzZXR0ZXIgaW5zdGVhZCBvZiBmcm96ZW4gb3Igbm9uLXdyaXRhYmxlIHByb3BzXG4gICAgICAgICAgLy8gYmVjYXVzZSB0aGF0IHdvbid0IHRocm93IGluIGEgbm9uLXN0cmljdCBtb2RlIGZ1bmN0aW9uLlxuICAgICAgICAgIHRocm93IEVycm9yKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBpZiAodHlwZW9mIFJlZmxlY3QgPT09ICdvYmplY3QnICYmIFJlZmxlY3QuY29uc3RydWN0KSB7XG4gICAgICAgIC8vIFdlIGNvbnN0cnVjdCBhIGRpZmZlcmVudCBjb250cm9sIGZvciB0aGlzIGNhc2UgdG8gaW5jbHVkZSBhbnkgZXh0cmFcbiAgICAgICAgLy8gZnJhbWVzIGFkZGVkIGJ5IHRoZSBjb25zdHJ1Y3QgY2FsbC5cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBSZWZsZWN0LmNvbnN0cnVjdChGYWtlLCBbXSk7XG4gICAgICAgIH0gY2F0Y2ggKHgpIHtcbiAgICAgICAgICBjb250cm9sID0geDtcbiAgICAgICAgfVxuXG4gICAgICAgIFJlZmxlY3QuY29uc3RydWN0KGZuLCBbXSwgRmFrZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIEZha2UuY2FsbCgpO1xuICAgICAgICB9IGNhdGNoICh4KSB7XG4gICAgICAgICAgY29udHJvbCA9IHg7XG4gICAgICAgIH1cblxuICAgICAgICBmbi5jYWxsKEZha2UucHJvdG90eXBlKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdHJ5IHtcbiAgICAgICAgdGhyb3cgRXJyb3IoKTtcbiAgICAgIH0gY2F0Y2ggKHgpIHtcbiAgICAgICAgY29udHJvbCA9IHg7XG4gICAgICB9XG5cbiAgICAgIGZuKCk7XG4gICAgfVxuICB9IGNhdGNoIChzYW1wbGUpIHtcbiAgICAvLyBUaGlzIGlzIGlubGluZWQgbWFudWFsbHkgYmVjYXVzZSBjbG9zdXJlIGRvZXNuJ3QgZG8gaXQgZm9yIHVzLlxuICAgIGlmIChzYW1wbGUgJiYgY29udHJvbCAmJiB0eXBlb2Ygc2FtcGxlLnN0YWNrID09PSAnc3RyaW5nJykge1xuICAgICAgLy8gVGhpcyBleHRyYWN0cyB0aGUgZmlyc3QgZnJhbWUgZnJvbSB0aGUgc2FtcGxlIHRoYXQgaXNuJ3QgYWxzbyBpbiB0aGUgY29udHJvbC5cbiAgICAgIC8vIFNraXBwaW5nIG9uZSBmcmFtZSB0aGF0IHdlIGFzc3VtZSBpcyB0aGUgZnJhbWUgdGhhdCBjYWxscyB0aGUgdHdvLlxuICAgICAgdmFyIHNhbXBsZUxpbmVzID0gc2FtcGxlLnN0YWNrLnNwbGl0KCdcXG4nKTtcbiAgICAgIHZhciBjb250cm9sTGluZXMgPSBjb250cm9sLnN0YWNrLnNwbGl0KCdcXG4nKTtcbiAgICAgIHZhciBzID0gc2FtcGxlTGluZXMubGVuZ3RoIC0gMTtcbiAgICAgIHZhciBjID0gY29udHJvbExpbmVzLmxlbmd0aCAtIDE7XG5cbiAgICAgIHdoaWxlIChzID49IDEgJiYgYyA+PSAwICYmIHNhbXBsZUxpbmVzW3NdICE9PSBjb250cm9sTGluZXNbY10pIHtcbiAgICAgICAgLy8gV2UgZXhwZWN0IGF0IGxlYXN0IG9uZSBzdGFjayBmcmFtZSB0byBiZSBzaGFyZWQuXG4gICAgICAgIC8vIFR5cGljYWxseSB0aGlzIHdpbGwgYmUgdGhlIHJvb3QgbW9zdCBvbmUuIEhvd2V2ZXIsIHN0YWNrIGZyYW1lcyBtYXkgYmVcbiAgICAgICAgLy8gY3V0IG9mZiBkdWUgdG8gbWF4aW11bSBzdGFjayBsaW1pdHMuIEluIHRoaXMgY2FzZSwgb25lIG1heWJlIGN1dCBvZmZcbiAgICAgICAgLy8gZWFybGllciB0aGFuIHRoZSBvdGhlci4gV2UgYXNzdW1lIHRoYXQgdGhlIHNhbXBsZSBpcyBsb25nZXIgb3IgdGhlIHNhbWVcbiAgICAgICAgLy8gYW5kIHRoZXJlIGZvciBjdXQgb2ZmIGVhcmxpZXIuIFNvIHdlIHNob3VsZCBmaW5kIHRoZSByb290IG1vc3QgZnJhbWUgaW5cbiAgICAgICAgLy8gdGhlIHNhbXBsZSBzb21ld2hlcmUgaW4gdGhlIGNvbnRyb2wuXG4gICAgICAgIGMtLTtcbiAgICAgIH1cblxuICAgICAgZm9yICg7IHMgPj0gMSAmJiBjID49IDA7IHMtLSwgYy0tKSB7XG4gICAgICAgIC8vIE5leHQgd2UgZmluZCB0aGUgZmlyc3Qgb25lIHRoYXQgaXNuJ3QgdGhlIHNhbWUgd2hpY2ggc2hvdWxkIGJlIHRoZVxuICAgICAgICAvLyBmcmFtZSB0aGF0IGNhbGxlZCBvdXIgc2FtcGxlIGZ1bmN0aW9uIGFuZCB0aGUgY29udHJvbC5cbiAgICAgICAgaWYgKHNhbXBsZUxpbmVzW3NdICE9PSBjb250cm9sTGluZXNbY10pIHtcbiAgICAgICAgICAvLyBJbiBWOCwgdGhlIGZpcnN0IGxpbmUgaXMgZGVzY3JpYmluZyB0aGUgbWVzc2FnZSBidXQgb3RoZXIgVk1zIGRvbid0LlxuICAgICAgICAgIC8vIElmIHdlJ3JlIGFib3V0IHRvIHJldHVybiB0aGUgZmlyc3QgbGluZSwgYW5kIHRoZSBjb250cm9sIGlzIGFsc28gb24gdGhlIHNhbWVcbiAgICAgICAgICAvLyBsaW5lLCB0aGF0J3MgYSBwcmV0dHkgZ29vZCBpbmRpY2F0b3IgdGhhdCBvdXIgc2FtcGxlIHRocmV3IGF0IHNhbWUgbGluZSBhc1xuICAgICAgICAgIC8vIHRoZSBjb250cm9sLiBJLmUuIGJlZm9yZSB3ZSBlbnRlcmVkIHRoZSBzYW1wbGUgZnJhbWUuIFNvIHdlIGlnbm9yZSB0aGlzIHJlc3VsdC5cbiAgICAgICAgICAvLyBUaGlzIGNhbiBoYXBwZW4gaWYgeW91IHBhc3NlZCBhIGNsYXNzIHRvIGZ1bmN0aW9uIGNvbXBvbmVudCwgb3Igbm9uLWZ1bmN0aW9uLlxuICAgICAgICAgIGlmIChzICE9PSAxIHx8IGMgIT09IDEpIHtcbiAgICAgICAgICAgIGRvIHtcbiAgICAgICAgICAgICAgcy0tO1xuICAgICAgICAgICAgICBjLS07IC8vIFdlIG1heSBzdGlsbCBoYXZlIHNpbWlsYXIgaW50ZXJtZWRpYXRlIGZyYW1lcyBmcm9tIHRoZSBjb25zdHJ1Y3QgY2FsbC5cbiAgICAgICAgICAgICAgLy8gVGhlIG5leHQgb25lIHRoYXQgaXNuJ3QgdGhlIHNhbWUgc2hvdWxkIGJlIG91ciBtYXRjaCB0aG91Z2guXG5cbiAgICAgICAgICAgICAgaWYgKGMgPCAwIHx8IHNhbXBsZUxpbmVzW3NdICE9PSBjb250cm9sTGluZXNbY10pIHtcbiAgICAgICAgICAgICAgICAvLyBWOCBhZGRzIGEgXCJuZXdcIiBwcmVmaXggZm9yIG5hdGl2ZSBjbGFzc2VzLiBMZXQncyByZW1vdmUgaXQgdG8gbWFrZSBpdCBwcmV0dGllci5cbiAgICAgICAgICAgICAgICB2YXIgX2ZyYW1lID0gJ1xcbicgKyBzYW1wbGVMaW5lc1tzXS5yZXBsYWNlKCcgYXQgbmV3ICcsICcgYXQgJyk7IC8vIElmIG91ciBjb21wb25lbnQgZnJhbWUgaXMgbGFiZWxlZCBcIjxhbm9ueW1vdXM+XCJcbiAgICAgICAgICAgICAgICAvLyBidXQgd2UgaGF2ZSBhIHVzZXItcHJvdmlkZWQgXCJkaXNwbGF5TmFtZVwiXG4gICAgICAgICAgICAgICAgLy8gc3BsaWNlIGl0IGluIHRvIG1ha2UgdGhlIHN0YWNrIG1vcmUgcmVhZGFibGUuXG5cblxuICAgICAgICAgICAgICAgIGlmIChmbi5kaXNwbGF5TmFtZSAmJiBfZnJhbWUuaW5jbHVkZXMoJzxhbm9ueW1vdXM+JykpIHtcbiAgICAgICAgICAgICAgICAgIF9mcmFtZSA9IF9mcmFtZS5yZXBsYWNlKCc8YW5vbnltb3VzPicsIGZuLmRpc3BsYXlOYW1lKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBpZiAodHlwZW9mIGZuID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbXBvbmVudEZyYW1lQ2FjaGUuc2V0KGZuLCBfZnJhbWUpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gLy8gUmV0dXJuIHRoZSBsaW5lIHdlIGZvdW5kLlxuXG5cbiAgICAgICAgICAgICAgICByZXR1cm4gX2ZyYW1lO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IHdoaWxlIChzID49IDEgJiYgYyA+PSAwKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBmaW5hbGx5IHtcbiAgICByZWVudHJ5ID0gZmFsc2U7XG5cbiAgICB7XG4gICAgICBSZWFjdEN1cnJlbnREaXNwYXRjaGVyLmN1cnJlbnQgPSBwcmV2aW91c0Rpc3BhdGNoZXI7XG4gICAgICByZWVuYWJsZUxvZ3MoKTtcbiAgICB9XG5cbiAgICBFcnJvci5wcmVwYXJlU3RhY2tUcmFjZSA9IHByZXZpb3VzUHJlcGFyZVN0YWNrVHJhY2U7XG4gIH0gLy8gRmFsbGJhY2sgdG8ganVzdCB1c2luZyB0aGUgbmFtZSBpZiB3ZSBjb3VsZG4ndCBtYWtlIGl0IHRocm93LlxuXG5cbiAgdmFyIG5hbWUgPSBmbiA/IGZuLmRpc3BsYXlOYW1lIHx8IGZuLm5hbWUgOiAnJztcbiAgdmFyIHN5bnRoZXRpY0ZyYW1lID0gbmFtZSA/IGRlc2NyaWJlQnVpbHRJbkNvbXBvbmVudEZyYW1lKG5hbWUpIDogJyc7XG5cbiAge1xuICAgIGlmICh0eXBlb2YgZm4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGNvbXBvbmVudEZyYW1lQ2FjaGUuc2V0KGZuLCBzeW50aGV0aWNGcmFtZSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHN5bnRoZXRpY0ZyYW1lO1xufVxuZnVuY3Rpb24gZGVzY3JpYmVGdW5jdGlvbkNvbXBvbmVudEZyYW1lKGZuLCBzb3VyY2UsIG93bmVyRm4pIHtcbiAge1xuICAgIHJldHVybiBkZXNjcmliZU5hdGl2ZUNvbXBvbmVudEZyYW1lKGZuLCBmYWxzZSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gc2hvdWxkQ29uc3RydWN0KENvbXBvbmVudCkge1xuICB2YXIgcHJvdG90eXBlID0gQ29tcG9uZW50LnByb3RvdHlwZTtcbiAgcmV0dXJuICEhKHByb3RvdHlwZSAmJiBwcm90b3R5cGUuaXNSZWFjdENvbXBvbmVudCk7XG59XG5cbmZ1bmN0aW9uIGRlc2NyaWJlVW5rbm93bkVsZW1lbnRUeXBlRnJhbWVJbkRFVih0eXBlLCBzb3VyY2UsIG93bmVyRm4pIHtcblxuICBpZiAodHlwZSA9PSBudWxsKSB7XG4gICAgcmV0dXJuICcnO1xuICB9XG5cbiAgaWYgKHR5cGVvZiB0eXBlID09PSAnZnVuY3Rpb24nKSB7XG4gICAge1xuICAgICAgcmV0dXJuIGRlc2NyaWJlTmF0aXZlQ29tcG9uZW50RnJhbWUodHlwZSwgc2hvdWxkQ29uc3RydWN0KHR5cGUpKTtcbiAgICB9XG4gIH1cblxuICBpZiAodHlwZW9mIHR5cGUgPT09ICdzdHJpbmcnKSB7XG4gICAgcmV0dXJuIGRlc2NyaWJlQnVpbHRJbkNvbXBvbmVudEZyYW1lKHR5cGUpO1xuICB9XG5cbiAgc3dpdGNoICh0eXBlKSB7XG4gICAgY2FzZSBSRUFDVF9TVVNQRU5TRV9UWVBFOlxuICAgICAgcmV0dXJuIGRlc2NyaWJlQnVpbHRJbkNvbXBvbmVudEZyYW1lKCdTdXNwZW5zZScpO1xuXG4gICAgY2FzZSBSRUFDVF9TVVNQRU5TRV9MSVNUX1RZUEU6XG4gICAgICByZXR1cm4gZGVzY3JpYmVCdWlsdEluQ29tcG9uZW50RnJhbWUoJ1N1c3BlbnNlTGlzdCcpO1xuICB9XG5cbiAgaWYgKHR5cGVvZiB0eXBlID09PSAnb2JqZWN0Jykge1xuICAgIHN3aXRjaCAodHlwZS4kJHR5cGVvZikge1xuICAgICAgY2FzZSBSRUFDVF9GT1JXQVJEX1JFRl9UWVBFOlxuICAgICAgICByZXR1cm4gZGVzY3JpYmVGdW5jdGlvbkNvbXBvbmVudEZyYW1lKHR5cGUucmVuZGVyKTtcblxuICAgICAgY2FzZSBSRUFDVF9NRU1PX1RZUEU6XG4gICAgICAgIC8vIE1lbW8gbWF5IGNvbnRhaW4gYW55IGNvbXBvbmVudCB0eXBlIHNvIHdlIHJlY3Vyc2l2ZWx5IHJlc29sdmUgaXQuXG4gICAgICAgIHJldHVybiBkZXNjcmliZVVua25vd25FbGVtZW50VHlwZUZyYW1lSW5ERVYodHlwZS50eXBlLCBzb3VyY2UsIG93bmVyRm4pO1xuXG4gICAgICBjYXNlIFJFQUNUX0xBWllfVFlQRTpcbiAgICAgICAge1xuICAgICAgICAgIHZhciBsYXp5Q29tcG9uZW50ID0gdHlwZTtcbiAgICAgICAgICB2YXIgcGF5bG9hZCA9IGxhenlDb21wb25lbnQuX3BheWxvYWQ7XG4gICAgICAgICAgdmFyIGluaXQgPSBsYXp5Q29tcG9uZW50Ll9pbml0O1xuXG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIC8vIExhenkgbWF5IGNvbnRhaW4gYW55IGNvbXBvbmVudCB0eXBlIHNvIHdlIHJlY3Vyc2l2ZWx5IHJlc29sdmUgaXQuXG4gICAgICAgICAgICByZXR1cm4gZGVzY3JpYmVVbmtub3duRWxlbWVudFR5cGVGcmFtZUluREVWKGluaXQocGF5bG9hZCksIHNvdXJjZSwgb3duZXJGbik7XG4gICAgICAgICAgfSBjYXRjaCAoeCkge31cbiAgICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiAnJztcbn1cblxudmFyIGhhc093blByb3BlcnR5ID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcblxudmFyIGxvZ2dlZFR5cGVGYWlsdXJlcyA9IHt9O1xudmFyIFJlYWN0RGVidWdDdXJyZW50RnJhbWUgPSBSZWFjdFNoYXJlZEludGVybmFscy5SZWFjdERlYnVnQ3VycmVudEZyYW1lO1xuXG5mdW5jdGlvbiBzZXRDdXJyZW50bHlWYWxpZGF0aW5nRWxlbWVudChlbGVtZW50KSB7XG4gIHtcbiAgICBpZiAoZWxlbWVudCkge1xuICAgICAgdmFyIG93bmVyID0gZWxlbWVudC5fb3duZXI7XG4gICAgICB2YXIgc3RhY2sgPSBkZXNjcmliZVVua25vd25FbGVtZW50VHlwZUZyYW1lSW5ERVYoZWxlbWVudC50eXBlLCBlbGVtZW50Ll9zb3VyY2UsIG93bmVyID8gb3duZXIudHlwZSA6IG51bGwpO1xuICAgICAgUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZS5zZXRFeHRyYVN0YWNrRnJhbWUoc3RhY2spO1xuICAgIH0gZWxzZSB7XG4gICAgICBSZWFjdERlYnVnQ3VycmVudEZyYW1lLnNldEV4dHJhU3RhY2tGcmFtZShudWxsKTtcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gY2hlY2tQcm9wVHlwZXModHlwZVNwZWNzLCB2YWx1ZXMsIGxvY2F0aW9uLCBjb21wb25lbnROYW1lLCBlbGVtZW50KSB7XG4gIHtcbiAgICAvLyAkRmxvd0ZpeE1lIFRoaXMgaXMgb2theSBidXQgRmxvdyBkb2Vzbid0IGtub3cgaXQuXG4gICAgdmFyIGhhcyA9IEZ1bmN0aW9uLmNhbGwuYmluZChoYXNPd25Qcm9wZXJ0eSk7XG5cbiAgICBmb3IgKHZhciB0eXBlU3BlY05hbWUgaW4gdHlwZVNwZWNzKSB7XG4gICAgICBpZiAoaGFzKHR5cGVTcGVjcywgdHlwZVNwZWNOYW1lKSkge1xuICAgICAgICB2YXIgZXJyb3IkMSA9IHZvaWQgMDsgLy8gUHJvcCB0eXBlIHZhbGlkYXRpb24gbWF5IHRocm93LiBJbiBjYXNlIHRoZXkgZG8sIHdlIGRvbid0IHdhbnQgdG9cbiAgICAgICAgLy8gZmFpbCB0aGUgcmVuZGVyIHBoYXNlIHdoZXJlIGl0IGRpZG4ndCBmYWlsIGJlZm9yZS4gU28gd2UgbG9nIGl0LlxuICAgICAgICAvLyBBZnRlciB0aGVzZSBoYXZlIGJlZW4gY2xlYW5lZCB1cCwgd2UnbGwgbGV0IHRoZW0gdGhyb3cuXG5cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAvLyBUaGlzIGlzIGludGVudGlvbmFsbHkgYW4gaW52YXJpYW50IHRoYXQgZ2V0cyBjYXVnaHQuIEl0J3MgdGhlIHNhbWVcbiAgICAgICAgICAvLyBiZWhhdmlvciBhcyB3aXRob3V0IHRoaXMgc3RhdGVtZW50IGV4Y2VwdCB3aXRoIGEgYmV0dGVyIG1lc3NhZ2UuXG4gICAgICAgICAgaWYgKHR5cGVvZiB0eXBlU3BlY3NbdHlwZVNwZWNOYW1lXSAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHJlYWN0LWludGVybmFsL3Byb2QtZXJyb3ItY29kZXNcbiAgICAgICAgICAgIHZhciBlcnIgPSBFcnJvcigoY29tcG9uZW50TmFtZSB8fCAnUmVhY3QgY2xhc3MnKSArICc6ICcgKyBsb2NhdGlvbiArICcgdHlwZSBgJyArIHR5cGVTcGVjTmFtZSArICdgIGlzIGludmFsaWQ7ICcgKyAnaXQgbXVzdCBiZSBhIGZ1bmN0aW9uLCB1c3VhbGx5IGZyb20gdGhlIGBwcm9wLXR5cGVzYCBwYWNrYWdlLCBidXQgcmVjZWl2ZWQgYCcgKyB0eXBlb2YgdHlwZVNwZWNzW3R5cGVTcGVjTmFtZV0gKyAnYC4nICsgJ1RoaXMgb2Z0ZW4gaGFwcGVucyBiZWNhdXNlIG9mIHR5cG9zIHN1Y2ggYXMgYFByb3BUeXBlcy5mdW5jdGlvbmAgaW5zdGVhZCBvZiBgUHJvcFR5cGVzLmZ1bmNgLicpO1xuICAgICAgICAgICAgZXJyLm5hbWUgPSAnSW52YXJpYW50IFZpb2xhdGlvbic7XG4gICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgZXJyb3IkMSA9IHR5cGVTcGVjc1t0eXBlU3BlY05hbWVdKHZhbHVlcywgdHlwZVNwZWNOYW1lLCBjb21wb25lbnROYW1lLCBsb2NhdGlvbiwgbnVsbCwgJ1NFQ1JFVF9ET19OT1RfUEFTU19USElTX09SX1lPVV9XSUxMX0JFX0ZJUkVEJyk7XG4gICAgICAgIH0gY2F0Y2ggKGV4KSB7XG4gICAgICAgICAgZXJyb3IkMSA9IGV4O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGVycm9yJDEgJiYgIShlcnJvciQxIGluc3RhbmNlb2YgRXJyb3IpKSB7XG4gICAgICAgICAgc2V0Q3VycmVudGx5VmFsaWRhdGluZ0VsZW1lbnQoZWxlbWVudCk7XG5cbiAgICAgICAgICBlcnJvcignJXM6IHR5cGUgc3BlY2lmaWNhdGlvbiBvZiAlcycgKyAnIGAlc2AgaXMgaW52YWxpZDsgdGhlIHR5cGUgY2hlY2tlciAnICsgJ2Z1bmN0aW9uIG11c3QgcmV0dXJuIGBudWxsYCBvciBhbiBgRXJyb3JgIGJ1dCByZXR1cm5lZCBhICVzLiAnICsgJ1lvdSBtYXkgaGF2ZSBmb3Jnb3R0ZW4gdG8gcGFzcyBhbiBhcmd1bWVudCB0byB0aGUgdHlwZSBjaGVja2VyICcgKyAnY3JlYXRvciAoYXJyYXlPZiwgaW5zdGFuY2VPZiwgb2JqZWN0T2YsIG9uZU9mLCBvbmVPZlR5cGUsIGFuZCAnICsgJ3NoYXBlIGFsbCByZXF1aXJlIGFuIGFyZ3VtZW50KS4nLCBjb21wb25lbnROYW1lIHx8ICdSZWFjdCBjbGFzcycsIGxvY2F0aW9uLCB0eXBlU3BlY05hbWUsIHR5cGVvZiBlcnJvciQxKTtcblxuICAgICAgICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50KG51bGwpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGVycm9yJDEgaW5zdGFuY2VvZiBFcnJvciAmJiAhKGVycm9yJDEubWVzc2FnZSBpbiBsb2dnZWRUeXBlRmFpbHVyZXMpKSB7XG4gICAgICAgICAgLy8gT25seSBtb25pdG9yIHRoaXMgZmFpbHVyZSBvbmNlIGJlY2F1c2UgdGhlcmUgdGVuZHMgdG8gYmUgYSBsb3Qgb2YgdGhlXG4gICAgICAgICAgLy8gc2FtZSBlcnJvci5cbiAgICAgICAgICBsb2dnZWRUeXBlRmFpbHVyZXNbZXJyb3IkMS5tZXNzYWdlXSA9IHRydWU7XG4gICAgICAgICAgc2V0Q3VycmVudGx5VmFsaWRhdGluZ0VsZW1lbnQoZWxlbWVudCk7XG5cbiAgICAgICAgICBlcnJvcignRmFpbGVkICVzIHR5cGU6ICVzJywgbG9jYXRpb24sIGVycm9yJDEubWVzc2FnZSk7XG5cbiAgICAgICAgICBzZXRDdXJyZW50bHlWYWxpZGF0aW5nRWxlbWVudChudWxsKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG52YXIgaXNBcnJheUltcGwgPSBBcnJheS5pc0FycmF5OyAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tcmVkZWNsYXJlXG5cbmZ1bmN0aW9uIGlzQXJyYXkoYSkge1xuICByZXR1cm4gaXNBcnJheUltcGwoYSk7XG59XG5cbi8qXG4gKiBUaGUgYCcnICsgdmFsdWVgIHBhdHRlcm4gKHVzZWQgaW4gaW4gcGVyZi1zZW5zaXRpdmUgY29kZSkgdGhyb3dzIGZvciBTeW1ib2xcbiAqIGFuZCBUZW1wb3JhbC4qIHR5cGVzLiBTZWUgaHR0cHM6Ly9naXRodWIuY29tL2ZhY2Vib29rL3JlYWN0L3B1bGwvMjIwNjQuXG4gKlxuICogVGhlIGZ1bmN0aW9ucyBpbiB0aGlzIG1vZHVsZSB3aWxsIHRocm93IGFuIGVhc2llci10by11bmRlcnN0YW5kLFxuICogZWFzaWVyLXRvLWRlYnVnIGV4Y2VwdGlvbiB3aXRoIGEgY2xlYXIgZXJyb3JzIG1lc3NhZ2UgbWVzc2FnZSBleHBsYWluaW5nIHRoZVxuICogcHJvYmxlbS4gKEluc3RlYWQgb2YgYSBjb25mdXNpbmcgZXhjZXB0aW9uIHRocm93biBpbnNpZGUgdGhlIGltcGxlbWVudGF0aW9uXG4gKiBvZiB0aGUgYHZhbHVlYCBvYmplY3QpLlxuICovXG4vLyAkRmxvd0ZpeE1lIG9ubHkgY2FsbGVkIGluIERFViwgc28gdm9pZCByZXR1cm4gaXMgbm90IHBvc3NpYmxlLlxuZnVuY3Rpb24gdHlwZU5hbWUodmFsdWUpIHtcbiAge1xuICAgIC8vIHRvU3RyaW5nVGFnIGlzIG5lZWRlZCBmb3IgbmFtZXNwYWNlZCB0eXBlcyBsaWtlIFRlbXBvcmFsLkluc3RhbnRcbiAgICB2YXIgaGFzVG9TdHJpbmdUYWcgPSB0eXBlb2YgU3ltYm9sID09PSAnZnVuY3Rpb24nICYmIFN5bWJvbC50b1N0cmluZ1RhZztcbiAgICB2YXIgdHlwZSA9IGhhc1RvU3RyaW5nVGFnICYmIHZhbHVlW1N5bWJvbC50b1N0cmluZ1RhZ10gfHwgdmFsdWUuY29uc3RydWN0b3IubmFtZSB8fCAnT2JqZWN0JztcbiAgICByZXR1cm4gdHlwZTtcbiAgfVxufSAvLyAkRmxvd0ZpeE1lIG9ubHkgY2FsbGVkIGluIERFViwgc28gdm9pZCByZXR1cm4gaXMgbm90IHBvc3NpYmxlLlxuXG5cbmZ1bmN0aW9uIHdpbGxDb2VyY2lvblRocm93KHZhbHVlKSB7XG4gIHtcbiAgICB0cnkge1xuICAgICAgdGVzdFN0cmluZ0NvZXJjaW9uKHZhbHVlKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGVzdFN0cmluZ0NvZXJjaW9uKHZhbHVlKSB7XG4gIC8vIElmIHlvdSBlbmRlZCB1cCBoZXJlIGJ5IGZvbGxvd2luZyBhbiBleGNlcHRpb24gY2FsbCBzdGFjaywgaGVyZSdzIHdoYXQnc1xuICAvLyBoYXBwZW5lZDogeW91IHN1cHBsaWVkIGFuIG9iamVjdCBvciBzeW1ib2wgdmFsdWUgdG8gUmVhY3QgKGFzIGEgcHJvcCwga2V5LFxuICAvLyBET00gYXR0cmlidXRlLCBDU1MgcHJvcGVydHksIHN0cmluZyByZWYsIGV0Yy4pIGFuZCB3aGVuIFJlYWN0IHRyaWVkIHRvXG4gIC8vIGNvZXJjZSBpdCB0byBhIHN0cmluZyB1c2luZyBgJycgKyB2YWx1ZWAsIGFuIGV4Y2VwdGlvbiB3YXMgdGhyb3duLlxuICAvL1xuICAvLyBUaGUgbW9zdCBjb21tb24gdHlwZXMgdGhhdCB3aWxsIGNhdXNlIHRoaXMgZXhjZXB0aW9uIGFyZSBgU3ltYm9sYCBpbnN0YW5jZXNcbiAgLy8gYW5kIFRlbXBvcmFsIG9iamVjdHMgbGlrZSBgVGVtcG9yYWwuSW5zdGFudGAuIEJ1dCBhbnkgb2JqZWN0IHRoYXQgaGFzIGFcbiAgLy8gYHZhbHVlT2ZgIG9yIGBbU3ltYm9sLnRvUHJpbWl0aXZlXWAgbWV0aG9kIHRoYXQgdGhyb3dzIHdpbGwgYWxzbyBjYXVzZSB0aGlzXG4gIC8vIGV4Y2VwdGlvbi4gKExpYnJhcnkgYXV0aG9ycyBkbyB0aGlzIHRvIHByZXZlbnQgdXNlcnMgZnJvbSB1c2luZyBidWlsdC1pblxuICAvLyBudW1lcmljIG9wZXJhdG9ycyBsaWtlIGArYCBvciBjb21wYXJpc29uIG9wZXJhdG9ycyBsaWtlIGA+PWAgYmVjYXVzZSBjdXN0b21cbiAgLy8gbWV0aG9kcyBhcmUgbmVlZGVkIHRvIHBlcmZvcm0gYWNjdXJhdGUgYXJpdGhtZXRpYyBvciBjb21wYXJpc29uLilcbiAgLy9cbiAgLy8gVG8gZml4IHRoZSBwcm9ibGVtLCBjb2VyY2UgdGhpcyBvYmplY3Qgb3Igc3ltYm9sIHZhbHVlIHRvIGEgc3RyaW5nIGJlZm9yZVxuICAvLyBwYXNzaW5nIGl0IHRvIFJlYWN0LiBUaGUgbW9zdCByZWxpYWJsZSB3YXkgaXMgdXN1YWxseSBgU3RyaW5nKHZhbHVlKWAuXG4gIC8vXG4gIC8vIFRvIGZpbmQgd2hpY2ggdmFsdWUgaXMgdGhyb3dpbmcsIGNoZWNrIHRoZSBicm93c2VyIG9yIGRlYnVnZ2VyIGNvbnNvbGUuXG4gIC8vIEJlZm9yZSB0aGlzIGV4Y2VwdGlvbiB3YXMgdGhyb3duLCB0aGVyZSBzaG91bGQgYmUgYGNvbnNvbGUuZXJyb3JgIG91dHB1dFxuICAvLyB0aGF0IHNob3dzIHRoZSB0eXBlIChTeW1ib2wsIFRlbXBvcmFsLlBsYWluRGF0ZSwgZXRjLikgdGhhdCBjYXVzZWQgdGhlXG4gIC8vIHByb2JsZW0gYW5kIGhvdyB0aGF0IHR5cGUgd2FzIHVzZWQ6IGtleSwgYXRycmlidXRlLCBpbnB1dCB2YWx1ZSBwcm9wLCBldGMuXG4gIC8vIEluIG1vc3QgY2FzZXMsIHRoaXMgY29uc29sZSBvdXRwdXQgYWxzbyBzaG93cyB0aGUgY29tcG9uZW50IGFuZCBpdHNcbiAgLy8gYW5jZXN0b3IgY29tcG9uZW50cyB3aGVyZSB0aGUgZXhjZXB0aW9uIGhhcHBlbmVkLlxuICAvL1xuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaW50ZXJuYWwvc2FmZS1zdHJpbmctY29lcmNpb25cbiAgcmV0dXJuICcnICsgdmFsdWU7XG59XG5mdW5jdGlvbiBjaGVja0tleVN0cmluZ0NvZXJjaW9uKHZhbHVlKSB7XG4gIHtcbiAgICBpZiAod2lsbENvZXJjaW9uVGhyb3codmFsdWUpKSB7XG4gICAgICBlcnJvcignVGhlIHByb3ZpZGVkIGtleSBpcyBhbiB1bnN1cHBvcnRlZCB0eXBlICVzLicgKyAnIFRoaXMgdmFsdWUgbXVzdCBiZSBjb2VyY2VkIHRvIGEgc3RyaW5nIGJlZm9yZSBiZWZvcmUgdXNpbmcgaXQgaGVyZS4nLCB0eXBlTmFtZSh2YWx1ZSkpO1xuXG4gICAgICByZXR1cm4gdGVzdFN0cmluZ0NvZXJjaW9uKHZhbHVlKTsgLy8gdGhyb3cgKHRvIGhlbHAgY2FsbGVycyBmaW5kIHRyb3VibGVzaG9vdGluZyBjb21tZW50cylcbiAgICB9XG4gIH1cbn1cblxudmFyIFJlYWN0Q3VycmVudE93bmVyID0gUmVhY3RTaGFyZWRJbnRlcm5hbHMuUmVhY3RDdXJyZW50T3duZXI7XG52YXIgUkVTRVJWRURfUFJPUFMgPSB7XG4gIGtleTogdHJ1ZSxcbiAgcmVmOiB0cnVlLFxuICBfX3NlbGY6IHRydWUsXG4gIF9fc291cmNlOiB0cnVlXG59O1xudmFyIHNwZWNpYWxQcm9wS2V5V2FybmluZ1Nob3duO1xudmFyIHNwZWNpYWxQcm9wUmVmV2FybmluZ1Nob3duO1xudmFyIGRpZFdhcm5BYm91dFN0cmluZ1JlZnM7XG5cbntcbiAgZGlkV2FybkFib3V0U3RyaW5nUmVmcyA9IHt9O1xufVxuXG5mdW5jdGlvbiBoYXNWYWxpZFJlZihjb25maWcpIHtcbiAge1xuICAgIGlmIChoYXNPd25Qcm9wZXJ0eS5jYWxsKGNvbmZpZywgJ3JlZicpKSB7XG4gICAgICB2YXIgZ2V0dGVyID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihjb25maWcsICdyZWYnKS5nZXQ7XG5cbiAgICAgIGlmIChnZXR0ZXIgJiYgZ2V0dGVyLmlzUmVhY3RXYXJuaW5nKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gY29uZmlnLnJlZiAhPT0gdW5kZWZpbmVkO1xufVxuXG5mdW5jdGlvbiBoYXNWYWxpZEtleShjb25maWcpIHtcbiAge1xuICAgIGlmIChoYXNPd25Qcm9wZXJ0eS5jYWxsKGNvbmZpZywgJ2tleScpKSB7XG4gICAgICB2YXIgZ2V0dGVyID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihjb25maWcsICdrZXknKS5nZXQ7XG5cbiAgICAgIGlmIChnZXR0ZXIgJiYgZ2V0dGVyLmlzUmVhY3RXYXJuaW5nKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gY29uZmlnLmtleSAhPT0gdW5kZWZpbmVkO1xufVxuXG5mdW5jdGlvbiB3YXJuSWZTdHJpbmdSZWZDYW5ub3RCZUF1dG9Db252ZXJ0ZWQoY29uZmlnLCBzZWxmKSB7XG4gIHtcbiAgICBpZiAodHlwZW9mIGNvbmZpZy5yZWYgPT09ICdzdHJpbmcnICYmIFJlYWN0Q3VycmVudE93bmVyLmN1cnJlbnQgJiYgc2VsZiAmJiBSZWFjdEN1cnJlbnRPd25lci5jdXJyZW50LnN0YXRlTm9kZSAhPT0gc2VsZikge1xuICAgICAgdmFyIGNvbXBvbmVudE5hbWUgPSBnZXRDb21wb25lbnROYW1lRnJvbVR5cGUoUmVhY3RDdXJyZW50T3duZXIuY3VycmVudC50eXBlKTtcblxuICAgICAgaWYgKCFkaWRXYXJuQWJvdXRTdHJpbmdSZWZzW2NvbXBvbmVudE5hbWVdKSB7XG4gICAgICAgIGVycm9yKCdDb21wb25lbnQgXCIlc1wiIGNvbnRhaW5zIHRoZSBzdHJpbmcgcmVmIFwiJXNcIi4gJyArICdTdXBwb3J0IGZvciBzdHJpbmcgcmVmcyB3aWxsIGJlIHJlbW92ZWQgaW4gYSBmdXR1cmUgbWFqb3IgcmVsZWFzZS4gJyArICdUaGlzIGNhc2UgY2Fubm90IGJlIGF1dG9tYXRpY2FsbHkgY29udmVydGVkIHRvIGFuIGFycm93IGZ1bmN0aW9uLiAnICsgJ1dlIGFzayB5b3UgdG8gbWFudWFsbHkgZml4IHRoaXMgY2FzZSBieSB1c2luZyB1c2VSZWYoKSBvciBjcmVhdGVSZWYoKSBpbnN0ZWFkLiAnICsgJ0xlYXJuIG1vcmUgYWJvdXQgdXNpbmcgcmVmcyBzYWZlbHkgaGVyZTogJyArICdodHRwczovL3JlYWN0anMub3JnL2xpbmsvc3RyaWN0LW1vZGUtc3RyaW5nLXJlZicsIGdldENvbXBvbmVudE5hbWVGcm9tVHlwZShSZWFjdEN1cnJlbnRPd25lci5jdXJyZW50LnR5cGUpLCBjb25maWcucmVmKTtcblxuICAgICAgICBkaWRXYXJuQWJvdXRTdHJpbmdSZWZzW2NvbXBvbmVudE5hbWVdID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gZGVmaW5lS2V5UHJvcFdhcm5pbmdHZXR0ZXIocHJvcHMsIGRpc3BsYXlOYW1lKSB7XG4gIHtcbiAgICB2YXIgd2FybkFib3V0QWNjZXNzaW5nS2V5ID0gZnVuY3Rpb24gKCkge1xuICAgICAgaWYgKCFzcGVjaWFsUHJvcEtleVdhcm5pbmdTaG93bikge1xuICAgICAgICBzcGVjaWFsUHJvcEtleVdhcm5pbmdTaG93biA9IHRydWU7XG5cbiAgICAgICAgZXJyb3IoJyVzOiBga2V5YCBpcyBub3QgYSBwcm9wLiBUcnlpbmcgdG8gYWNjZXNzIGl0IHdpbGwgcmVzdWx0ICcgKyAnaW4gYHVuZGVmaW5lZGAgYmVpbmcgcmV0dXJuZWQuIElmIHlvdSBuZWVkIHRvIGFjY2VzcyB0aGUgc2FtZSAnICsgJ3ZhbHVlIHdpdGhpbiB0aGUgY2hpbGQgY29tcG9uZW50LCB5b3Ugc2hvdWxkIHBhc3MgaXQgYXMgYSBkaWZmZXJlbnQgJyArICdwcm9wLiAoaHR0cHM6Ly9yZWFjdGpzLm9yZy9saW5rL3NwZWNpYWwtcHJvcHMpJywgZGlzcGxheU5hbWUpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICB3YXJuQWJvdXRBY2Nlc3NpbmdLZXkuaXNSZWFjdFdhcm5pbmcgPSB0cnVlO1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShwcm9wcywgJ2tleScsIHtcbiAgICAgIGdldDogd2FybkFib3V0QWNjZXNzaW5nS2V5LFxuICAgICAgY29uZmlndXJhYmxlOiB0cnVlXG4gICAgfSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gZGVmaW5lUmVmUHJvcFdhcm5pbmdHZXR0ZXIocHJvcHMsIGRpc3BsYXlOYW1lKSB7XG4gIHtcbiAgICB2YXIgd2FybkFib3V0QWNjZXNzaW5nUmVmID0gZnVuY3Rpb24gKCkge1xuICAgICAgaWYgKCFzcGVjaWFsUHJvcFJlZldhcm5pbmdTaG93bikge1xuICAgICAgICBzcGVjaWFsUHJvcFJlZldhcm5pbmdTaG93biA9IHRydWU7XG5cbiAgICAgICAgZXJyb3IoJyVzOiBgcmVmYCBpcyBub3QgYSBwcm9wLiBUcnlpbmcgdG8gYWNjZXNzIGl0IHdpbGwgcmVzdWx0ICcgKyAnaW4gYHVuZGVmaW5lZGAgYmVpbmcgcmV0dXJuZWQuIElmIHlvdSBuZWVkIHRvIGFjY2VzcyB0aGUgc2FtZSAnICsgJ3ZhbHVlIHdpdGhpbiB0aGUgY2hpbGQgY29tcG9uZW50LCB5b3Ugc2hvdWxkIHBhc3MgaXQgYXMgYSBkaWZmZXJlbnQgJyArICdwcm9wLiAoaHR0cHM6Ly9yZWFjdGpzLm9yZy9saW5rL3NwZWNpYWwtcHJvcHMpJywgZGlzcGxheU5hbWUpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICB3YXJuQWJvdXRBY2Nlc3NpbmdSZWYuaXNSZWFjdFdhcm5pbmcgPSB0cnVlO1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShwcm9wcywgJ3JlZicsIHtcbiAgICAgIGdldDogd2FybkFib3V0QWNjZXNzaW5nUmVmLFxuICAgICAgY29uZmlndXJhYmxlOiB0cnVlXG4gICAgfSk7XG4gIH1cbn1cbi8qKlxuICogRmFjdG9yeSBtZXRob2QgdG8gY3JlYXRlIGEgbmV3IFJlYWN0IGVsZW1lbnQuIFRoaXMgbm8gbG9uZ2VyIGFkaGVyZXMgdG9cbiAqIHRoZSBjbGFzcyBwYXR0ZXJuLCBzbyBkbyBub3QgdXNlIG5ldyB0byBjYWxsIGl0LiBBbHNvLCBpbnN0YW5jZW9mIGNoZWNrXG4gKiB3aWxsIG5vdCB3b3JrLiBJbnN0ZWFkIHRlc3QgJCR0eXBlb2YgZmllbGQgYWdhaW5zdCBTeW1ib2wuZm9yKCdyZWFjdC5lbGVtZW50JykgdG8gY2hlY2tcbiAqIGlmIHNvbWV0aGluZyBpcyBhIFJlYWN0IEVsZW1lbnQuXG4gKlxuICogQHBhcmFtIHsqfSB0eXBlXG4gKiBAcGFyYW0geyp9IHByb3BzXG4gKiBAcGFyYW0geyp9IGtleVxuICogQHBhcmFtIHtzdHJpbmd8b2JqZWN0fSByZWZcbiAqIEBwYXJhbSB7Kn0gb3duZXJcbiAqIEBwYXJhbSB7Kn0gc2VsZiBBICp0ZW1wb3JhcnkqIGhlbHBlciB0byBkZXRlY3QgcGxhY2VzIHdoZXJlIGB0aGlzYCBpc1xuICogZGlmZmVyZW50IGZyb20gdGhlIGBvd25lcmAgd2hlbiBSZWFjdC5jcmVhdGVFbGVtZW50IGlzIGNhbGxlZCwgc28gdGhhdCB3ZVxuICogY2FuIHdhcm4uIFdlIHdhbnQgdG8gZ2V0IHJpZCBvZiBvd25lciBhbmQgcmVwbGFjZSBzdHJpbmcgYHJlZmBzIHdpdGggYXJyb3dcbiAqIGZ1bmN0aW9ucywgYW5kIGFzIGxvbmcgYXMgYHRoaXNgIGFuZCBvd25lciBhcmUgdGhlIHNhbWUsIHRoZXJlIHdpbGwgYmUgbm9cbiAqIGNoYW5nZSBpbiBiZWhhdmlvci5cbiAqIEBwYXJhbSB7Kn0gc291cmNlIEFuIGFubm90YXRpb24gb2JqZWN0IChhZGRlZCBieSBhIHRyYW5zcGlsZXIgb3Igb3RoZXJ3aXNlKVxuICogaW5kaWNhdGluZyBmaWxlbmFtZSwgbGluZSBudW1iZXIsIGFuZC9vciBvdGhlciBpbmZvcm1hdGlvbi5cbiAqIEBpbnRlcm5hbFxuICovXG5cblxudmFyIFJlYWN0RWxlbWVudCA9IGZ1bmN0aW9uICh0eXBlLCBrZXksIHJlZiwgc2VsZiwgc291cmNlLCBvd25lciwgcHJvcHMpIHtcbiAgdmFyIGVsZW1lbnQgPSB7XG4gICAgLy8gVGhpcyB0YWcgYWxsb3dzIHVzIHRvIHVuaXF1ZWx5IGlkZW50aWZ5IHRoaXMgYXMgYSBSZWFjdCBFbGVtZW50XG4gICAgJCR0eXBlb2Y6IFJFQUNUX0VMRU1FTlRfVFlQRSxcbiAgICAvLyBCdWlsdC1pbiBwcm9wZXJ0aWVzIHRoYXQgYmVsb25nIG9uIHRoZSBlbGVtZW50XG4gICAgdHlwZTogdHlwZSxcbiAgICBrZXk6IGtleSxcbiAgICByZWY6IHJlZixcbiAgICBwcm9wczogcHJvcHMsXG4gICAgLy8gUmVjb3JkIHRoZSBjb21wb25lbnQgcmVzcG9uc2libGUgZm9yIGNyZWF0aW5nIHRoaXMgZWxlbWVudC5cbiAgICBfb3duZXI6IG93bmVyXG4gIH07XG5cbiAge1xuICAgIC8vIFRoZSB2YWxpZGF0aW9uIGZsYWcgaXMgY3VycmVudGx5IG11dGF0aXZlLiBXZSBwdXQgaXQgb25cbiAgICAvLyBhbiBleHRlcm5hbCBiYWNraW5nIHN0b3JlIHNvIHRoYXQgd2UgY2FuIGZyZWV6ZSB0aGUgd2hvbGUgb2JqZWN0LlxuICAgIC8vIFRoaXMgY2FuIGJlIHJlcGxhY2VkIHdpdGggYSBXZWFrTWFwIG9uY2UgdGhleSBhcmUgaW1wbGVtZW50ZWQgaW5cbiAgICAvLyBjb21tb25seSB1c2VkIGRldmVsb3BtZW50IGVudmlyb25tZW50cy5cbiAgICBlbGVtZW50Ll9zdG9yZSA9IHt9OyAvLyBUbyBtYWtlIGNvbXBhcmluZyBSZWFjdEVsZW1lbnRzIGVhc2llciBmb3IgdGVzdGluZyBwdXJwb3Nlcywgd2UgbWFrZVxuICAgIC8vIHRoZSB2YWxpZGF0aW9uIGZsYWcgbm9uLWVudW1lcmFibGUgKHdoZXJlIHBvc3NpYmxlLCB3aGljaCBzaG91bGRcbiAgICAvLyBpbmNsdWRlIGV2ZXJ5IGVudmlyb25tZW50IHdlIHJ1biB0ZXN0cyBpbiksIHNvIHRoZSB0ZXN0IGZyYW1ld29ya1xuICAgIC8vIGlnbm9yZXMgaXQuXG5cbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZWxlbWVudC5fc3RvcmUsICd2YWxpZGF0ZWQnLCB7XG4gICAgICBjb25maWd1cmFibGU6IGZhbHNlLFxuICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICB3cml0YWJsZTogdHJ1ZSxcbiAgICAgIHZhbHVlOiBmYWxzZVxuICAgIH0pOyAvLyBzZWxmIGFuZCBzb3VyY2UgYXJlIERFViBvbmx5IHByb3BlcnRpZXMuXG5cbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZWxlbWVudCwgJ19zZWxmJywge1xuICAgICAgY29uZmlndXJhYmxlOiBmYWxzZSxcbiAgICAgIGVudW1lcmFibGU6IGZhbHNlLFxuICAgICAgd3JpdGFibGU6IGZhbHNlLFxuICAgICAgdmFsdWU6IHNlbGZcbiAgICB9KTsgLy8gVHdvIGVsZW1lbnRzIGNyZWF0ZWQgaW4gdHdvIGRpZmZlcmVudCBwbGFjZXMgc2hvdWxkIGJlIGNvbnNpZGVyZWRcbiAgICAvLyBlcXVhbCBmb3IgdGVzdGluZyBwdXJwb3NlcyBhbmQgdGhlcmVmb3JlIHdlIGhpZGUgaXQgZnJvbSBlbnVtZXJhdGlvbi5cblxuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShlbGVtZW50LCAnX3NvdXJjZScsIHtcbiAgICAgIGNvbmZpZ3VyYWJsZTogZmFsc2UsXG4gICAgICBlbnVtZXJhYmxlOiBmYWxzZSxcbiAgICAgIHdyaXRhYmxlOiBmYWxzZSxcbiAgICAgIHZhbHVlOiBzb3VyY2VcbiAgICB9KTtcblxuICAgIGlmIChPYmplY3QuZnJlZXplKSB7XG4gICAgICBPYmplY3QuZnJlZXplKGVsZW1lbnQucHJvcHMpO1xuICAgICAgT2JqZWN0LmZyZWV6ZShlbGVtZW50KTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZWxlbWVudDtcbn07XG4vKipcbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9yZWFjdGpzL3JmY3MvcHVsbC8xMDdcbiAqIEBwYXJhbSB7Kn0gdHlwZVxuICogQHBhcmFtIHtvYmplY3R9IHByb3BzXG4gKiBAcGFyYW0ge3N0cmluZ30ga2V5XG4gKi9cblxuZnVuY3Rpb24ganN4REVWKHR5cGUsIGNvbmZpZywgbWF5YmVLZXksIHNvdXJjZSwgc2VsZikge1xuICB7XG4gICAgdmFyIHByb3BOYW1lOyAvLyBSZXNlcnZlZCBuYW1lcyBhcmUgZXh0cmFjdGVkXG5cbiAgICB2YXIgcHJvcHMgPSB7fTtcbiAgICB2YXIga2V5ID0gbnVsbDtcbiAgICB2YXIgcmVmID0gbnVsbDsgLy8gQ3VycmVudGx5LCBrZXkgY2FuIGJlIHNwcmVhZCBpbiBhcyBhIHByb3AuIFRoaXMgY2F1c2VzIGEgcG90ZW50aWFsXG4gICAgLy8gaXNzdWUgaWYga2V5IGlzIGFsc28gZXhwbGljaXRseSBkZWNsYXJlZCAoaWUuIDxkaXYgey4uLnByb3BzfSBrZXk9XCJIaVwiIC8+XG4gICAgLy8gb3IgPGRpdiBrZXk9XCJIaVwiIHsuLi5wcm9wc30gLz4gKS4gV2Ugd2FudCB0byBkZXByZWNhdGUga2V5IHNwcmVhZCxcbiAgICAvLyBidXQgYXMgYW4gaW50ZXJtZWRpYXJ5IHN0ZXAsIHdlIHdpbGwgdXNlIGpzeERFViBmb3IgZXZlcnl0aGluZyBleGNlcHRcbiAgICAvLyA8ZGl2IHsuLi5wcm9wc30ga2V5PVwiSGlcIiAvPiwgYmVjYXVzZSB3ZSBhcmVuJ3QgY3VycmVudGx5IGFibGUgdG8gdGVsbCBpZlxuICAgIC8vIGtleSBpcyBleHBsaWNpdGx5IGRlY2xhcmVkIHRvIGJlIHVuZGVmaW5lZCBvciBub3QuXG5cbiAgICBpZiAobWF5YmVLZXkgIT09IHVuZGVmaW5lZCkge1xuICAgICAge1xuICAgICAgICBjaGVja0tleVN0cmluZ0NvZXJjaW9uKG1heWJlS2V5KTtcbiAgICAgIH1cblxuICAgICAga2V5ID0gJycgKyBtYXliZUtleTtcbiAgICB9XG5cbiAgICBpZiAoaGFzVmFsaWRLZXkoY29uZmlnKSkge1xuICAgICAge1xuICAgICAgICBjaGVja0tleVN0cmluZ0NvZXJjaW9uKGNvbmZpZy5rZXkpO1xuICAgICAgfVxuXG4gICAgICBrZXkgPSAnJyArIGNvbmZpZy5rZXk7XG4gICAgfVxuXG4gICAgaWYgKGhhc1ZhbGlkUmVmKGNvbmZpZykpIHtcbiAgICAgIHJlZiA9IGNvbmZpZy5yZWY7XG4gICAgICB3YXJuSWZTdHJpbmdSZWZDYW5ub3RCZUF1dG9Db252ZXJ0ZWQoY29uZmlnLCBzZWxmKTtcbiAgICB9IC8vIFJlbWFpbmluZyBwcm9wZXJ0aWVzIGFyZSBhZGRlZCB0byBhIG5ldyBwcm9wcyBvYmplY3RcblxuXG4gICAgZm9yIChwcm9wTmFtZSBpbiBjb25maWcpIHtcbiAgICAgIGlmIChoYXNPd25Qcm9wZXJ0eS5jYWxsKGNvbmZpZywgcHJvcE5hbWUpICYmICFSRVNFUlZFRF9QUk9QUy5oYXNPd25Qcm9wZXJ0eShwcm9wTmFtZSkpIHtcbiAgICAgICAgcHJvcHNbcHJvcE5hbWVdID0gY29uZmlnW3Byb3BOYW1lXTtcbiAgICAgIH1cbiAgICB9IC8vIFJlc29sdmUgZGVmYXVsdCBwcm9wc1xuXG5cbiAgICBpZiAodHlwZSAmJiB0eXBlLmRlZmF1bHRQcm9wcykge1xuICAgICAgdmFyIGRlZmF1bHRQcm9wcyA9IHR5cGUuZGVmYXVsdFByb3BzO1xuXG4gICAgICBmb3IgKHByb3BOYW1lIGluIGRlZmF1bHRQcm9wcykge1xuICAgICAgICBpZiAocHJvcHNbcHJvcE5hbWVdID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBwcm9wc1twcm9wTmFtZV0gPSBkZWZhdWx0UHJvcHNbcHJvcE5hbWVdO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGtleSB8fCByZWYpIHtcbiAgICAgIHZhciBkaXNwbGF5TmFtZSA9IHR5cGVvZiB0eXBlID09PSAnZnVuY3Rpb24nID8gdHlwZS5kaXNwbGF5TmFtZSB8fCB0eXBlLm5hbWUgfHwgJ1Vua25vd24nIDogdHlwZTtcblxuICAgICAgaWYgKGtleSkge1xuICAgICAgICBkZWZpbmVLZXlQcm9wV2FybmluZ0dldHRlcihwcm9wcywgZGlzcGxheU5hbWUpO1xuICAgICAgfVxuXG4gICAgICBpZiAocmVmKSB7XG4gICAgICAgIGRlZmluZVJlZlByb3BXYXJuaW5nR2V0dGVyKHByb3BzLCBkaXNwbGF5TmFtZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIFJlYWN0RWxlbWVudCh0eXBlLCBrZXksIHJlZiwgc2VsZiwgc291cmNlLCBSZWFjdEN1cnJlbnRPd25lci5jdXJyZW50LCBwcm9wcyk7XG4gIH1cbn1cblxudmFyIFJlYWN0Q3VycmVudE93bmVyJDEgPSBSZWFjdFNoYXJlZEludGVybmFscy5SZWFjdEN1cnJlbnRPd25lcjtcbnZhciBSZWFjdERlYnVnQ3VycmVudEZyYW1lJDEgPSBSZWFjdFNoYXJlZEludGVybmFscy5SZWFjdERlYnVnQ3VycmVudEZyYW1lO1xuXG5mdW5jdGlvbiBzZXRDdXJyZW50bHlWYWxpZGF0aW5nRWxlbWVudCQxKGVsZW1lbnQpIHtcbiAge1xuICAgIGlmIChlbGVtZW50KSB7XG4gICAgICB2YXIgb3duZXIgPSBlbGVtZW50Ll9vd25lcjtcbiAgICAgIHZhciBzdGFjayA9IGRlc2NyaWJlVW5rbm93bkVsZW1lbnRUeXBlRnJhbWVJbkRFVihlbGVtZW50LnR5cGUsIGVsZW1lbnQuX3NvdXJjZSwgb3duZXIgPyBvd25lci50eXBlIDogbnVsbCk7XG4gICAgICBSZWFjdERlYnVnQ3VycmVudEZyYW1lJDEuc2V0RXh0cmFTdGFja0ZyYW1lKHN0YWNrKTtcbiAgICB9IGVsc2Uge1xuICAgICAgUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZSQxLnNldEV4dHJhU3RhY2tGcmFtZShudWxsKTtcbiAgICB9XG4gIH1cbn1cblxudmFyIHByb3BUeXBlc01pc3NwZWxsV2FybmluZ1Nob3duO1xuXG57XG4gIHByb3BUeXBlc01pc3NwZWxsV2FybmluZ1Nob3duID0gZmFsc2U7XG59XG4vKipcbiAqIFZlcmlmaWVzIHRoZSBvYmplY3QgaXMgYSBSZWFjdEVsZW1lbnQuXG4gKiBTZWUgaHR0cHM6Ly9yZWFjdGpzLm9yZy9kb2NzL3JlYWN0LWFwaS5odG1sI2lzdmFsaWRlbGVtZW50XG4gKiBAcGFyYW0gez9vYmplY3R9IG9iamVjdFxuICogQHJldHVybiB7Ym9vbGVhbn0gVHJ1ZSBpZiBgb2JqZWN0YCBpcyBhIFJlYWN0RWxlbWVudC5cbiAqIEBmaW5hbFxuICovXG5cblxuZnVuY3Rpb24gaXNWYWxpZEVsZW1lbnQob2JqZWN0KSB7XG4gIHtcbiAgICByZXR1cm4gdHlwZW9mIG9iamVjdCA9PT0gJ29iamVjdCcgJiYgb2JqZWN0ICE9PSBudWxsICYmIG9iamVjdC4kJHR5cGVvZiA9PT0gUkVBQ1RfRUxFTUVOVF9UWVBFO1xuICB9XG59XG5cbmZ1bmN0aW9uIGdldERlY2xhcmF0aW9uRXJyb3JBZGRlbmR1bSgpIHtcbiAge1xuICAgIGlmIChSZWFjdEN1cnJlbnRPd25lciQxLmN1cnJlbnQpIHtcbiAgICAgIHZhciBuYW1lID0gZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKFJlYWN0Q3VycmVudE93bmVyJDEuY3VycmVudC50eXBlKTtcblxuICAgICAgaWYgKG5hbWUpIHtcbiAgICAgICAgcmV0dXJuICdcXG5cXG5DaGVjayB0aGUgcmVuZGVyIG1ldGhvZCBvZiBgJyArIG5hbWUgKyAnYC4nO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiAnJztcbiAgfVxufVxuXG5mdW5jdGlvbiBnZXRTb3VyY2VJbmZvRXJyb3JBZGRlbmR1bShzb3VyY2UpIHtcbiAge1xuICAgIGlmIChzb3VyY2UgIT09IHVuZGVmaW5lZCkge1xuICAgICAgdmFyIGZpbGVOYW1lID0gc291cmNlLmZpbGVOYW1lLnJlcGxhY2UoL14uKltcXFxcXFwvXS8sICcnKTtcbiAgICAgIHZhciBsaW5lTnVtYmVyID0gc291cmNlLmxpbmVOdW1iZXI7XG4gICAgICByZXR1cm4gJ1xcblxcbkNoZWNrIHlvdXIgY29kZSBhdCAnICsgZmlsZU5hbWUgKyAnOicgKyBsaW5lTnVtYmVyICsgJy4nO1xuICAgIH1cblxuICAgIHJldHVybiAnJztcbiAgfVxufVxuLyoqXG4gKiBXYXJuIGlmIHRoZXJlJ3Mgbm8ga2V5IGV4cGxpY2l0bHkgc2V0IG9uIGR5bmFtaWMgYXJyYXlzIG9mIGNoaWxkcmVuIG9yXG4gKiBvYmplY3Qga2V5cyBhcmUgbm90IHZhbGlkLiBUaGlzIGFsbG93cyB1cyB0byBrZWVwIHRyYWNrIG9mIGNoaWxkcmVuIGJldHdlZW5cbiAqIHVwZGF0ZXMuXG4gKi9cblxuXG52YXIgb3duZXJIYXNLZXlVc2VXYXJuaW5nID0ge307XG5cbmZ1bmN0aW9uIGdldEN1cnJlbnRDb21wb25lbnRFcnJvckluZm8ocGFyZW50VHlwZSkge1xuICB7XG4gICAgdmFyIGluZm8gPSBnZXREZWNsYXJhdGlvbkVycm9yQWRkZW5kdW0oKTtcblxuICAgIGlmICghaW5mbykge1xuICAgICAgdmFyIHBhcmVudE5hbWUgPSB0eXBlb2YgcGFyZW50VHlwZSA9PT0gJ3N0cmluZycgPyBwYXJlbnRUeXBlIDogcGFyZW50VHlwZS5kaXNwbGF5TmFtZSB8fCBwYXJlbnRUeXBlLm5hbWU7XG5cbiAgICAgIGlmIChwYXJlbnROYW1lKSB7XG4gICAgICAgIGluZm8gPSBcIlxcblxcbkNoZWNrIHRoZSB0b3AtbGV2ZWwgcmVuZGVyIGNhbGwgdXNpbmcgPFwiICsgcGFyZW50TmFtZSArIFwiPi5cIjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gaW5mbztcbiAgfVxufVxuLyoqXG4gKiBXYXJuIGlmIHRoZSBlbGVtZW50IGRvZXNuJ3QgaGF2ZSBhbiBleHBsaWNpdCBrZXkgYXNzaWduZWQgdG8gaXQuXG4gKiBUaGlzIGVsZW1lbnQgaXMgaW4gYW4gYXJyYXkuIFRoZSBhcnJheSBjb3VsZCBncm93IGFuZCBzaHJpbmsgb3IgYmVcbiAqIHJlb3JkZXJlZC4gQWxsIGNoaWxkcmVuIHRoYXQgaGF2ZW4ndCBhbHJlYWR5IGJlZW4gdmFsaWRhdGVkIGFyZSByZXF1aXJlZCB0b1xuICogaGF2ZSBhIFwia2V5XCIgcHJvcGVydHkgYXNzaWduZWQgdG8gaXQuIEVycm9yIHN0YXR1c2VzIGFyZSBjYWNoZWQgc28gYSB3YXJuaW5nXG4gKiB3aWxsIG9ubHkgYmUgc2hvd24gb25jZS5cbiAqXG4gKiBAaW50ZXJuYWxcbiAqIEBwYXJhbSB7UmVhY3RFbGVtZW50fSBlbGVtZW50IEVsZW1lbnQgdGhhdCByZXF1aXJlcyBhIGtleS5cbiAqIEBwYXJhbSB7Kn0gcGFyZW50VHlwZSBlbGVtZW50J3MgcGFyZW50J3MgdHlwZS5cbiAqL1xuXG5cbmZ1bmN0aW9uIHZhbGlkYXRlRXhwbGljaXRLZXkoZWxlbWVudCwgcGFyZW50VHlwZSkge1xuICB7XG4gICAgaWYgKCFlbGVtZW50Ll9zdG9yZSB8fCBlbGVtZW50Ll9zdG9yZS52YWxpZGF0ZWQgfHwgZWxlbWVudC5rZXkgIT0gbnVsbCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGVsZW1lbnQuX3N0b3JlLnZhbGlkYXRlZCA9IHRydWU7XG4gICAgdmFyIGN1cnJlbnRDb21wb25lbnRFcnJvckluZm8gPSBnZXRDdXJyZW50Q29tcG9uZW50RXJyb3JJbmZvKHBhcmVudFR5cGUpO1xuXG4gICAgaWYgKG93bmVySGFzS2V5VXNlV2FybmluZ1tjdXJyZW50Q29tcG9uZW50RXJyb3JJbmZvXSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIG93bmVySGFzS2V5VXNlV2FybmluZ1tjdXJyZW50Q29tcG9uZW50RXJyb3JJbmZvXSA9IHRydWU7IC8vIFVzdWFsbHkgdGhlIGN1cnJlbnQgb3duZXIgaXMgdGhlIG9mZmVuZGVyLCBidXQgaWYgaXQgYWNjZXB0cyBjaGlsZHJlbiBhcyBhXG4gICAgLy8gcHJvcGVydHksIGl0IG1heSBiZSB0aGUgY3JlYXRvciBvZiB0aGUgY2hpbGQgdGhhdCdzIHJlc3BvbnNpYmxlIGZvclxuICAgIC8vIGFzc2lnbmluZyBpdCBhIGtleS5cblxuICAgIHZhciBjaGlsZE93bmVyID0gJyc7XG5cbiAgICBpZiAoZWxlbWVudCAmJiBlbGVtZW50Ll9vd25lciAmJiBlbGVtZW50Ll9vd25lciAhPT0gUmVhY3RDdXJyZW50T3duZXIkMS5jdXJyZW50KSB7XG4gICAgICAvLyBHaXZlIHRoZSBjb21wb25lbnQgdGhhdCBvcmlnaW5hbGx5IGNyZWF0ZWQgdGhpcyBjaGlsZC5cbiAgICAgIGNoaWxkT3duZXIgPSBcIiBJdCB3YXMgcGFzc2VkIGEgY2hpbGQgZnJvbSBcIiArIGdldENvbXBvbmVudE5hbWVGcm9tVHlwZShlbGVtZW50Ll9vd25lci50eXBlKSArIFwiLlwiO1xuICAgIH1cblxuICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50JDEoZWxlbWVudCk7XG5cbiAgICBlcnJvcignRWFjaCBjaGlsZCBpbiBhIGxpc3Qgc2hvdWxkIGhhdmUgYSB1bmlxdWUgXCJrZXlcIiBwcm9wLicgKyAnJXMlcyBTZWUgaHR0cHM6Ly9yZWFjdGpzLm9yZy9saW5rL3dhcm5pbmcta2V5cyBmb3IgbW9yZSBpbmZvcm1hdGlvbi4nLCBjdXJyZW50Q29tcG9uZW50RXJyb3JJbmZvLCBjaGlsZE93bmVyKTtcblxuICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50JDEobnVsbCk7XG4gIH1cbn1cbi8qKlxuICogRW5zdXJlIHRoYXQgZXZlcnkgZWxlbWVudCBlaXRoZXIgaXMgcGFzc2VkIGluIGEgc3RhdGljIGxvY2F0aW9uLCBpbiBhblxuICogYXJyYXkgd2l0aCBhbiBleHBsaWNpdCBrZXlzIHByb3BlcnR5IGRlZmluZWQsIG9yIGluIGFuIG9iamVjdCBsaXRlcmFsXG4gKiB3aXRoIHZhbGlkIGtleSBwcm9wZXJ0eS5cbiAqXG4gKiBAaW50ZXJuYWxcbiAqIEBwYXJhbSB7UmVhY3ROb2RlfSBub2RlIFN0YXRpY2FsbHkgcGFzc2VkIGNoaWxkIG9mIGFueSB0eXBlLlxuICogQHBhcmFtIHsqfSBwYXJlbnRUeXBlIG5vZGUncyBwYXJlbnQncyB0eXBlLlxuICovXG5cblxuZnVuY3Rpb24gdmFsaWRhdGVDaGlsZEtleXMobm9kZSwgcGFyZW50VHlwZSkge1xuICB7XG4gICAgaWYgKHR5cGVvZiBub2RlICE9PSAnb2JqZWN0Jykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChpc0FycmF5KG5vZGUpKSB7XG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IG5vZGUubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgdmFyIGNoaWxkID0gbm9kZVtpXTtcblxuICAgICAgICBpZiAoaXNWYWxpZEVsZW1lbnQoY2hpbGQpKSB7XG4gICAgICAgICAgdmFsaWRhdGVFeHBsaWNpdEtleShjaGlsZCwgcGFyZW50VHlwZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGlzVmFsaWRFbGVtZW50KG5vZGUpKSB7XG4gICAgICAvLyBUaGlzIGVsZW1lbnQgd2FzIHBhc3NlZCBpbiBhIHZhbGlkIGxvY2F0aW9uLlxuICAgICAgaWYgKG5vZGUuX3N0b3JlKSB7XG4gICAgICAgIG5vZGUuX3N0b3JlLnZhbGlkYXRlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChub2RlKSB7XG4gICAgICB2YXIgaXRlcmF0b3JGbiA9IGdldEl0ZXJhdG9yRm4obm9kZSk7XG5cbiAgICAgIGlmICh0eXBlb2YgaXRlcmF0b3JGbiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAvLyBFbnRyeSBpdGVyYXRvcnMgdXNlZCB0byBwcm92aWRlIGltcGxpY2l0IGtleXMsXG4gICAgICAgIC8vIGJ1dCBub3cgd2UgcHJpbnQgYSBzZXBhcmF0ZSB3YXJuaW5nIGZvciB0aGVtIGxhdGVyLlxuICAgICAgICBpZiAoaXRlcmF0b3JGbiAhPT0gbm9kZS5lbnRyaWVzKSB7XG4gICAgICAgICAgdmFyIGl0ZXJhdG9yID0gaXRlcmF0b3JGbi5jYWxsKG5vZGUpO1xuICAgICAgICAgIHZhciBzdGVwO1xuXG4gICAgICAgICAgd2hpbGUgKCEoc3RlcCA9IGl0ZXJhdG9yLm5leHQoKSkuZG9uZSkge1xuICAgICAgICAgICAgaWYgKGlzVmFsaWRFbGVtZW50KHN0ZXAudmFsdWUpKSB7XG4gICAgICAgICAgICAgIHZhbGlkYXRlRXhwbGljaXRLZXkoc3RlcC52YWx1ZSwgcGFyZW50VHlwZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4vKipcbiAqIEdpdmVuIGFuIGVsZW1lbnQsIHZhbGlkYXRlIHRoYXQgaXRzIHByb3BzIGZvbGxvdyB0aGUgcHJvcFR5cGVzIGRlZmluaXRpb24sXG4gKiBwcm92aWRlZCBieSB0aGUgdHlwZS5cbiAqXG4gKiBAcGFyYW0ge1JlYWN0RWxlbWVudH0gZWxlbWVudFxuICovXG5cblxuZnVuY3Rpb24gdmFsaWRhdGVQcm9wVHlwZXMoZWxlbWVudCkge1xuICB7XG4gICAgdmFyIHR5cGUgPSBlbGVtZW50LnR5cGU7XG5cbiAgICBpZiAodHlwZSA9PT0gbnVsbCB8fCB0eXBlID09PSB1bmRlZmluZWQgfHwgdHlwZW9mIHR5cGUgPT09ICdzdHJpbmcnKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdmFyIHByb3BUeXBlcztcblxuICAgIGlmICh0eXBlb2YgdHlwZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgcHJvcFR5cGVzID0gdHlwZS5wcm9wVHlwZXM7XG4gICAgfSBlbHNlIGlmICh0eXBlb2YgdHlwZSA9PT0gJ29iamVjdCcgJiYgKHR5cGUuJCR0eXBlb2YgPT09IFJFQUNUX0ZPUldBUkRfUkVGX1RZUEUgfHwgLy8gTm90ZTogTWVtbyBvbmx5IGNoZWNrcyBvdXRlciBwcm9wcyBoZXJlLlxuICAgIC8vIElubmVyIHByb3BzIGFyZSBjaGVja2VkIGluIHRoZSByZWNvbmNpbGVyLlxuICAgIHR5cGUuJCR0eXBlb2YgPT09IFJFQUNUX01FTU9fVFlQRSkpIHtcbiAgICAgIHByb3BUeXBlcyA9IHR5cGUucHJvcFR5cGVzO1xuICAgIH0gZWxzZSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHByb3BUeXBlcykge1xuICAgICAgLy8gSW50ZW50aW9uYWxseSBpbnNpZGUgdG8gYXZvaWQgdHJpZ2dlcmluZyBsYXp5IGluaXRpYWxpemVyczpcbiAgICAgIHZhciBuYW1lID0gZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKHR5cGUpO1xuICAgICAgY2hlY2tQcm9wVHlwZXMocHJvcFR5cGVzLCBlbGVtZW50LnByb3BzLCAncHJvcCcsIG5hbWUsIGVsZW1lbnQpO1xuICAgIH0gZWxzZSBpZiAodHlwZS5Qcm9wVHlwZXMgIT09IHVuZGVmaW5lZCAmJiAhcHJvcFR5cGVzTWlzc3BlbGxXYXJuaW5nU2hvd24pIHtcbiAgICAgIHByb3BUeXBlc01pc3NwZWxsV2FybmluZ1Nob3duID0gdHJ1ZTsgLy8gSW50ZW50aW9uYWxseSBpbnNpZGUgdG8gYXZvaWQgdHJpZ2dlcmluZyBsYXp5IGluaXRpYWxpemVyczpcblxuICAgICAgdmFyIF9uYW1lID0gZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKHR5cGUpO1xuXG4gICAgICBlcnJvcignQ29tcG9uZW50ICVzIGRlY2xhcmVkIGBQcm9wVHlwZXNgIGluc3RlYWQgb2YgYHByb3BUeXBlc2AuIERpZCB5b3UgbWlzc3BlbGwgdGhlIHByb3BlcnR5IGFzc2lnbm1lbnQ/JywgX25hbWUgfHwgJ1Vua25vd24nKTtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIHR5cGUuZ2V0RGVmYXVsdFByb3BzID09PSAnZnVuY3Rpb24nICYmICF0eXBlLmdldERlZmF1bHRQcm9wcy5pc1JlYWN0Q2xhc3NBcHByb3ZlZCkge1xuICAgICAgZXJyb3IoJ2dldERlZmF1bHRQcm9wcyBpcyBvbmx5IHVzZWQgb24gY2xhc3NpYyBSZWFjdC5jcmVhdGVDbGFzcyAnICsgJ2RlZmluaXRpb25zLiBVc2UgYSBzdGF0aWMgcHJvcGVydHkgbmFtZWQgYGRlZmF1bHRQcm9wc2AgaW5zdGVhZC4nKTtcbiAgICB9XG4gIH1cbn1cbi8qKlxuICogR2l2ZW4gYSBmcmFnbWVudCwgdmFsaWRhdGUgdGhhdCBpdCBjYW4gb25seSBiZSBwcm92aWRlZCB3aXRoIGZyYWdtZW50IHByb3BzXG4gKiBAcGFyYW0ge1JlYWN0RWxlbWVudH0gZnJhZ21lbnRcbiAqL1xuXG5cbmZ1bmN0aW9uIHZhbGlkYXRlRnJhZ21lbnRQcm9wcyhmcmFnbWVudCkge1xuICB7XG4gICAgdmFyIGtleXMgPSBPYmplY3Qua2V5cyhmcmFnbWVudC5wcm9wcyk7XG5cbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGtleXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHZhciBrZXkgPSBrZXlzW2ldO1xuXG4gICAgICBpZiAoa2V5ICE9PSAnY2hpbGRyZW4nICYmIGtleSAhPT0gJ2tleScpIHtcbiAgICAgICAgc2V0Q3VycmVudGx5VmFsaWRhdGluZ0VsZW1lbnQkMShmcmFnbWVudCk7XG5cbiAgICAgICAgZXJyb3IoJ0ludmFsaWQgcHJvcCBgJXNgIHN1cHBsaWVkIHRvIGBSZWFjdC5GcmFnbWVudGAuICcgKyAnUmVhY3QuRnJhZ21lbnQgY2FuIG9ubHkgaGF2ZSBga2V5YCBhbmQgYGNoaWxkcmVuYCBwcm9wcy4nLCBrZXkpO1xuXG4gICAgICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50JDEobnVsbCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChmcmFnbWVudC5yZWYgIT09IG51bGwpIHtcbiAgICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50JDEoZnJhZ21lbnQpO1xuXG4gICAgICBlcnJvcignSW52YWxpZCBhdHRyaWJ1dGUgYHJlZmAgc3VwcGxpZWQgdG8gYFJlYWN0LkZyYWdtZW50YC4nKTtcblxuICAgICAgc2V0Q3VycmVudGx5VmFsaWRhdGluZ0VsZW1lbnQkMShudWxsKTtcbiAgICB9XG4gIH1cbn1cblxudmFyIGRpZFdhcm5BYm91dEtleVNwcmVhZCA9IHt9O1xuZnVuY3Rpb24ganN4V2l0aFZhbGlkYXRpb24odHlwZSwgcHJvcHMsIGtleSwgaXNTdGF0aWNDaGlsZHJlbiwgc291cmNlLCBzZWxmKSB7XG4gIHtcbiAgICB2YXIgdmFsaWRUeXBlID0gaXNWYWxpZEVsZW1lbnRUeXBlKHR5cGUpOyAvLyBXZSB3YXJuIGluIHRoaXMgY2FzZSBidXQgZG9uJ3QgdGhyb3cuIFdlIGV4cGVjdCB0aGUgZWxlbWVudCBjcmVhdGlvbiB0b1xuICAgIC8vIHN1Y2NlZWQgYW5kIHRoZXJlIHdpbGwgbGlrZWx5IGJlIGVycm9ycyBpbiByZW5kZXIuXG5cbiAgICBpZiAoIXZhbGlkVHlwZSkge1xuICAgICAgdmFyIGluZm8gPSAnJztcblxuICAgICAgaWYgKHR5cGUgPT09IHVuZGVmaW5lZCB8fCB0eXBlb2YgdHlwZSA9PT0gJ29iamVjdCcgJiYgdHlwZSAhPT0gbnVsbCAmJiBPYmplY3Qua2V5cyh0eXBlKS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgaW5mbyArPSAnIFlvdSBsaWtlbHkgZm9yZ290IHRvIGV4cG9ydCB5b3VyIGNvbXBvbmVudCBmcm9tIHRoZSBmaWxlICcgKyBcIml0J3MgZGVmaW5lZCBpbiwgb3IgeW91IG1pZ2h0IGhhdmUgbWl4ZWQgdXAgZGVmYXVsdCBhbmQgbmFtZWQgaW1wb3J0cy5cIjtcbiAgICAgIH1cblxuICAgICAgdmFyIHNvdXJjZUluZm8gPSBnZXRTb3VyY2VJbmZvRXJyb3JBZGRlbmR1bShzb3VyY2UpO1xuXG4gICAgICBpZiAoc291cmNlSW5mbykge1xuICAgICAgICBpbmZvICs9IHNvdXJjZUluZm87XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpbmZvICs9IGdldERlY2xhcmF0aW9uRXJyb3JBZGRlbmR1bSgpO1xuICAgICAgfVxuXG4gICAgICB2YXIgdHlwZVN0cmluZztcblxuICAgICAgaWYgKHR5cGUgPT09IG51bGwpIHtcbiAgICAgICAgdHlwZVN0cmluZyA9ICdudWxsJztcbiAgICAgIH0gZWxzZSBpZiAoaXNBcnJheSh0eXBlKSkge1xuICAgICAgICB0eXBlU3RyaW5nID0gJ2FycmF5JztcbiAgICAgIH0gZWxzZSBpZiAodHlwZSAhPT0gdW5kZWZpbmVkICYmIHR5cGUuJCR0eXBlb2YgPT09IFJFQUNUX0VMRU1FTlRfVFlQRSkge1xuICAgICAgICB0eXBlU3RyaW5nID0gXCI8XCIgKyAoZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKHR5cGUudHlwZSkgfHwgJ1Vua25vd24nKSArIFwiIC8+XCI7XG4gICAgICAgIGluZm8gPSAnIERpZCB5b3UgYWNjaWRlbnRhbGx5IGV4cG9ydCBhIEpTWCBsaXRlcmFsIGluc3RlYWQgb2YgYSBjb21wb25lbnQ/JztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHR5cGVTdHJpbmcgPSB0eXBlb2YgdHlwZTtcbiAgICAgIH1cblxuICAgICAgZXJyb3IoJ1JlYWN0LmpzeDogdHlwZSBpcyBpbnZhbGlkIC0tIGV4cGVjdGVkIGEgc3RyaW5nIChmb3IgJyArICdidWlsdC1pbiBjb21wb25lbnRzKSBvciBhIGNsYXNzL2Z1bmN0aW9uIChmb3IgY29tcG9zaXRlICcgKyAnY29tcG9uZW50cykgYnV0IGdvdDogJXMuJXMnLCB0eXBlU3RyaW5nLCBpbmZvKTtcbiAgICB9XG5cbiAgICB2YXIgZWxlbWVudCA9IGpzeERFVih0eXBlLCBwcm9wcywga2V5LCBzb3VyY2UsIHNlbGYpOyAvLyBUaGUgcmVzdWx0IGNhbiBiZSBudWxsaXNoIGlmIGEgbW9jayBvciBhIGN1c3RvbSBmdW5jdGlvbiBpcyB1c2VkLlxuICAgIC8vIFRPRE86IERyb3AgdGhpcyB3aGVuIHRoZXNlIGFyZSBubyBsb25nZXIgYWxsb3dlZCBhcyB0aGUgdHlwZSBhcmd1bWVudC5cblxuICAgIGlmIChlbGVtZW50ID09IG51bGwpIHtcbiAgICAgIHJldHVybiBlbGVtZW50O1xuICAgIH0gLy8gU2tpcCBrZXkgd2FybmluZyBpZiB0aGUgdHlwZSBpc24ndCB2YWxpZCBzaW5jZSBvdXIga2V5IHZhbGlkYXRpb24gbG9naWNcbiAgICAvLyBkb2Vzbid0IGV4cGVjdCBhIG5vbi1zdHJpbmcvZnVuY3Rpb24gdHlwZSBhbmQgY2FuIHRocm93IGNvbmZ1c2luZyBlcnJvcnMuXG4gICAgLy8gV2UgZG9uJ3Qgd2FudCBleGNlcHRpb24gYmVoYXZpb3IgdG8gZGlmZmVyIGJldHdlZW4gZGV2IGFuZCBwcm9kLlxuICAgIC8vIChSZW5kZXJpbmcgd2lsbCB0aHJvdyB3aXRoIGEgaGVscGZ1bCBtZXNzYWdlIGFuZCBhcyBzb29uIGFzIHRoZSB0eXBlIGlzXG4gICAgLy8gZml4ZWQsIHRoZSBrZXkgd2FybmluZ3Mgd2lsbCBhcHBlYXIuKVxuXG5cbiAgICBpZiAodmFsaWRUeXBlKSB7XG4gICAgICB2YXIgY2hpbGRyZW4gPSBwcm9wcy5jaGlsZHJlbjtcblxuICAgICAgaWYgKGNoaWxkcmVuICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgaWYgKGlzU3RhdGljQ2hpbGRyZW4pIHtcbiAgICAgICAgICBpZiAoaXNBcnJheShjaGlsZHJlbikpIHtcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgY2hpbGRyZW4ubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgdmFsaWRhdGVDaGlsZEtleXMoY2hpbGRyZW5baV0sIHR5cGUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoT2JqZWN0LmZyZWV6ZSkge1xuICAgICAgICAgICAgICBPYmplY3QuZnJlZXplKGNoaWxkcmVuKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZXJyb3IoJ1JlYWN0LmpzeDogU3RhdGljIGNoaWxkcmVuIHNob3VsZCBhbHdheXMgYmUgYW4gYXJyYXkuICcgKyAnWW91IGFyZSBsaWtlbHkgZXhwbGljaXRseSBjYWxsaW5nIFJlYWN0LmpzeHMgb3IgUmVhY3QuanN4REVWLiAnICsgJ1VzZSB0aGUgQmFiZWwgdHJhbnNmb3JtIGluc3RlYWQuJyk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZhbGlkYXRlQ2hpbGRLZXlzKGNoaWxkcmVuLCB0eXBlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHtcbiAgICAgIGlmIChoYXNPd25Qcm9wZXJ0eS5jYWxsKHByb3BzLCAna2V5JykpIHtcbiAgICAgICAgdmFyIGNvbXBvbmVudE5hbWUgPSBnZXRDb21wb25lbnROYW1lRnJvbVR5cGUodHlwZSk7XG4gICAgICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMocHJvcHMpLmZpbHRlcihmdW5jdGlvbiAoaykge1xuICAgICAgICAgIHJldHVybiBrICE9PSAna2V5JztcbiAgICAgICAgfSk7XG4gICAgICAgIHZhciBiZWZvcmVFeGFtcGxlID0ga2V5cy5sZW5ndGggPiAwID8gJ3trZXk6IHNvbWVLZXksICcgKyBrZXlzLmpvaW4oJzogLi4uLCAnKSArICc6IC4uLn0nIDogJ3trZXk6IHNvbWVLZXl9JztcblxuICAgICAgICBpZiAoIWRpZFdhcm5BYm91dEtleVNwcmVhZFtjb21wb25lbnROYW1lICsgYmVmb3JlRXhhbXBsZV0pIHtcbiAgICAgICAgICB2YXIgYWZ0ZXJFeGFtcGxlID0ga2V5cy5sZW5ndGggPiAwID8gJ3snICsga2V5cy5qb2luKCc6IC4uLiwgJykgKyAnOiAuLi59JyA6ICd7fSc7XG5cbiAgICAgICAgICBlcnJvcignQSBwcm9wcyBvYmplY3QgY29udGFpbmluZyBhIFwia2V5XCIgcHJvcCBpcyBiZWluZyBzcHJlYWQgaW50byBKU1g6XFxuJyArICcgIGxldCBwcm9wcyA9ICVzO1xcbicgKyAnICA8JXMgey4uLnByb3BzfSAvPlxcbicgKyAnUmVhY3Qga2V5cyBtdXN0IGJlIHBhc3NlZCBkaXJlY3RseSB0byBKU1ggd2l0aG91dCB1c2luZyBzcHJlYWQ6XFxuJyArICcgIGxldCBwcm9wcyA9ICVzO1xcbicgKyAnICA8JXMga2V5PXtzb21lS2V5fSB7Li4ucHJvcHN9IC8+JywgYmVmb3JlRXhhbXBsZSwgY29tcG9uZW50TmFtZSwgYWZ0ZXJFeGFtcGxlLCBjb21wb25lbnROYW1lKTtcblxuICAgICAgICAgIGRpZFdhcm5BYm91dEtleVNwcmVhZFtjb21wb25lbnROYW1lICsgYmVmb3JlRXhhbXBsZV0gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHR5cGUgPT09IFJFQUNUX0ZSQUdNRU5UX1RZUEUpIHtcbiAgICAgIHZhbGlkYXRlRnJhZ21lbnRQcm9wcyhlbGVtZW50KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdmFsaWRhdGVQcm9wVHlwZXMoZWxlbWVudCk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGVsZW1lbnQ7XG4gIH1cbn0gLy8gVGhlc2UgdHdvIGZ1bmN0aW9ucyBleGlzdCB0byBzdGlsbCBnZXQgY2hpbGQgd2FybmluZ3MgaW4gZGV2XG5cbnZhciBqc3hERVYkMSA9ICBqc3hXaXRoVmFsaWRhdGlvbiA7XG5cbmV4cG9ydHMuRnJhZ21lbnQgPSBSRUFDVF9GUkFHTUVOVF9UWVBFO1xuZXhwb3J0cy5qc3hERVYgPSBqc3hERVYkMTtcbiAgfSkoKTtcbn1cbiIsIid1c2Ugc3RyaWN0JztcblxuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WID09PSAncHJvZHVjdGlvbicpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSByZXF1aXJlKCcuL2Nqcy9yZWFjdC1qc3gtZGV2LXJ1bnRpbWUucHJvZHVjdGlvbi5taW4uanMnKTtcbn0gZWxzZSB7XG4gIG1vZHVsZS5leHBvcnRzID0gcmVxdWlyZSgnLi9janMvcmVhY3QtanN4LWRldi1ydW50aW1lLmRldmVsb3BtZW50LmpzJyk7XG59XG4iLCIvKipcbiAqIENoZWNrcyBpZiB0aGUgZ2l2ZW4gZ2xvYmFsIHNjb3BlIGlzIGEgSHViU3BvdCBleHRlbnNpb24gd29ya2VyLlxuICogQHJldHVybnMgVHJ1ZSBpZiB0aGUgZ2xvYmFsIHNjb3BlIGlzIGEgSHViU3BvdCBleHRlbnNpb24gd29ya2VyLlxuICovXG5jb25zdCBpc0V4dGVuc2lvbldvcmtlclNjb3BlID0gKGdsb2JhbFNjb3BlKSA9PiB0eXBlb2YgZ2xvYmFsU2NvcGUgPT09ICdvYmplY3QnICYmXG4gICAgZ2xvYmFsU2NvcGUgIT09IG51bGwgJiZcbiAgICAnX19IVUJTUE9UX0VYVEVOU0lPTl9XT1JLRVJfXycgaW4gZ2xvYmFsU2NvcGUgJiZcbiAgICBnbG9iYWxTY29wZS5fX0hVQlNQT1RfRVhURU5TSU9OX1dPUktFUl9fID09PSB0cnVlO1xuY29uc3Qgbm90SW5FeHRlbnNpb25Xb3JrZXIgPSAobmFtZSkgPT4gKCkgPT4ge1xuICAgIHRocm93IG5ldyBFcnJvcihgXCIke25hbWV9XCIgaXMgb25seSBhdmFpbGFibGUgd2hlbiBydW5uaW5nIGluc2lkZSBhIEh1YlNwb3QgVUkgZXh0ZW5zaW9uLiBUbyByZW5kZXIgZXh0ZW5zaW9ucyBpbiB0ZXN0cywgdXNlIHRoZSB0ZXN0aW5nIHV0aWxpdGllcyBmcm9tIFwiQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy90ZXN0aW5nXCIuYCk7XG59O1xuLyoqXG4gKiBBIGZha2Ugd29ya2VyIGdsb2JhbHMgb2JqZWN0IGZvciB1c2UgaW4gdGVzdCBlbnZpcm9ubWVudHMuXG4gKi9cbmNvbnN0IGZha2VXb3JrZXJHbG9iYWxzID0ge1xuICAgIGxvZ2dlcjoge1xuICAgICAgICBkZWJ1ZzogKGRhdGEpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGRhdGEpO1xuICAgICAgICB9LFxuICAgICAgICBpbmZvOiAoZGF0YSkgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5pbmZvKGRhdGEpO1xuICAgICAgICB9LFxuICAgICAgICB3YXJuOiAoZGF0YSkgPT4ge1xuICAgICAgICAgICAgY29uc29sZS53YXJuKGRhdGEpO1xuICAgICAgICB9LFxuICAgICAgICBlcnJvcjogKGRhdGEpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoZGF0YSk7XG4gICAgICAgIH0sXG4gICAgfSxcbiAgICBleHRlbmRfVjI6ICgpID0+IHtcbiAgICAgICAgLy8gTm8tb3AgaW4gdGVzdCBlbnZpcm9ubWVudFxuICAgIH0sXG4gICAgaHNXb3JrZXJBUEk6IHtcbiAgICAgICAgdXNlRXh0ZW5zaW9uQ29udGV4dDogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ3VzZUV4dGVuc2lvbkNvbnRleHQnKSxcbiAgICAgICAgdXNlRXh0ZW5zaW9uQWN0aW9uczogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ3VzZUV4dGVuc2lvbkFjdGlvbnMnKSxcbiAgICAgICAgdXNlRXh0ZW5zaW9uQXBpOiBub3RJbkV4dGVuc2lvbldvcmtlcigndXNlRXh0ZW5zaW9uQXBpJyksXG4gICAgICAgIHVzZUFwcFBhZ2VMb2NhdGlvbjogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ3VzZUFwcFBhZ2VMb2NhdGlvbicpLFxuICAgICAgICBmZXRjaENybVNlYXJjaDogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ2ZldGNoQ3JtU2VhcmNoJyksXG4gICAgICAgIGZldGNoQ3JtUHJvcGVydGllczogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ2ZldGNoQ3JtUHJvcGVydGllcycpLFxuICAgICAgICBmZXRjaEFzc29jaWF0aW9uczogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ2ZldGNoQXNzb2NpYXRpb25zJyksXG4gICAgICAgIGZldGNoSHViU3BvdEFwaTogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ2ZldGNoSHViU3BvdEFwaScpLFxuICAgICAgICBmb3JtYXRDcm1Qcm9wZXJ0aWVzOiBub3RJbkV4dGVuc2lvbldvcmtlcignZm9ybWF0Q3JtUHJvcGVydGllcycpLFxuICAgICAgICBmZXRjaFJlY29yZEFnZ3JlZ2F0aW9uOiBub3RJbkV4dGVuc2lvbldvcmtlcignZmV0Y2hSZWNvcmRBZ2dyZWdhdGlvbicpLFxuICAgICAgICBmZXRjaFJlY29yZFByb3BlcnRpZXM6IG5vdEluRXh0ZW5zaW9uV29ya2VyKCdmZXRjaFJlY29yZFByb3BlcnRpZXMnKSxcbiAgICAgICAgZmV0Y2hSZWNvcmRQcm9wZXJ0aWVzQ3VycmVudDogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ2ZldGNoUmVjb3JkUHJvcGVydGllc0N1cnJlbnQnKSxcbiAgICAgICAgZmV0Y2hSZWNvcmRBc3NvY2lhdGlvbnM6IG5vdEluRXh0ZW5zaW9uV29ya2VyKCdmZXRjaFJlY29yZEFzc29jaWF0aW9ucycpLFxuICAgICAgICBmZXRjaFJlY29yZEFzc29jaWF0aW9uc0N1cnJlbnQ6IG5vdEluRXh0ZW5zaW9uV29ya2VyKCdmZXRjaFJlY29yZEFzc29jaWF0aW9uc0N1cnJlbnQnKSxcbiAgICAgICAgZmV0Y2hSZWNvcmRTZWFyY2g6IG5vdEluRXh0ZW5zaW9uV29ya2VyKCdmZXRjaFJlY29yZFNlYXJjaCcpLFxuICAgICAgICBmZXRjaFNlbGVjdGlvbkJ5UXVlcnk6IG5vdEluRXh0ZW5zaW9uV29ya2VyKCdmZXRjaFNlbGVjdGlvbkJ5UXVlcnknKSxcbiAgICAgICAgZmV0Y2hTZWxlY3Rpb25CeUlkczogbm90SW5FeHRlbnNpb25Xb3JrZXIoJ2ZldGNoU2VsZWN0aW9uQnlJZHMnKSxcbiAgICB9LFxufTtcbi8qKlxuICogR2V0cyB0aGUgd29ya2VyIGdsb2JhbHMgb2JqZWN0IGZvciB0aGUgY3VycmVudCBlbnZpcm9ubWVudC5cbiAqIEByZXR1cm5zIFRoZSB3b3JrZXIgZ2xvYmFscyBvYmplY3QuXG4gKi9cbmV4cG9ydCBjb25zdCBnZXRXb3JrZXJHbG9iYWxzID0gKCkgPT4ge1xuICAgIHJldHVybiB0eXBlb2Ygc2VsZiAhPT0gJ3VuZGVmaW5lZCcgJiYgaXNFeHRlbnNpb25Xb3JrZXJTY29wZShzZWxmKVxuICAgICAgICA/IHNlbGZcbiAgICAgICAgOiBmYWtlV29ya2VyR2xvYmFscztcbn07XG4iLCJpbXBvcnQgeyBnZXRXb3JrZXJHbG9iYWxzIH0gZnJvbSAnLi9pbnRlcm5hbC9nbG9iYWwtdXRpbHMuanMnO1xuY29uc3QgZXh0ZW5kX1YyID0gZ2V0V29ya2VyR2xvYmFscygpLmV4dGVuZF9WMjtcbmV4cG9ydCBmdW5jdGlvbiBzZXJ2ZXJsZXNzKG5hbWUsIG9wdGlvbnMpIHtcbiAgICByZXR1cm4gc2VsZi5zZXJ2ZXJsZXNzKG5hbWUsIG9wdGlvbnMpO1xufVxuZXhwb3J0IGZ1bmN0aW9uIGZldGNoKHVybCwgb3B0aW9ucykge1xuICAgIHJldHVybiBzZWxmLmhzRmV0Y2godXJsLCBvcHRpb25zKTtcbn1cbmV4cG9ydCBjb25zdCBodWJzcG90ID0ge1xuICAgIGV4dGVuZDogZXh0ZW5kX1YyLFxuICAgIHNlcnZlcmxlc3MsXG4gICAgZmV0Y2gsXG59O1xuIiwiaW1wb3J0IHsgY3JlYXRlQ29udGV4dCwgdXNlQ29udGV4dCwgdXNlUmVmIH0gZnJvbSAncmVhY3QnO1xuY29uc3QgUmVhY3RSZW5kZXJNb2Nrc0NvbnRleHQgPSBjcmVhdGVDb250ZXh0KG51bGwpO1xuLyoqXG4gKiBDcmVhdGVzIGEgbW9jay1hd2FyZSBob29rIGZ1bmN0aW9uIHRoYXQgY2FuIGJlIHVzZWQgdG8gbW9jayB0aGUgb3JpZ2luYWwgaG9vayBmdW5jdGlvbi5cbiAqIFRoZSBtb2NrLWF3YXJlIGhvb2sgZnVuY3Rpb24gd2lsbCByZXR1cm4gdGhlIG1vY2tlZCBob29rIGZ1bmN0aW9uIGlmIGEgbW9jayBpcyBmb3VuZCwgb3RoZXJ3aXNlIGl0IHdpbGwgcmV0dXJuIHRoZSBvcmlnaW5hbCBob29rIGZ1bmN0aW9uLlxuICpcbiAqIEBwYXJhbSBob29rTmFtZSBUaGUgbmFtZSBvZiB0aGUgaG9vayB0byBtb2NrIHRoYXQgY29ycmVzcG9uZHMgdG8gdGhlIGtleSBpbiB0aGUgTW9ja3MgaW50ZXJmYWNlXG4gKiBAcGFyYW0gb3JpZ2luYWxIb29rRnVuY3Rpb24gVGhlIG9yaWdpbmFsIGhvb2sgZnVuY3Rpb24gdG8gY2FsbCBpZiBubyBtb2NrIGlzIGZvdW5kXG4gKiBAcmV0dXJucyBUaGUgbW9ja2VkIGhvb2sgZnVuY3Rpb24gb3IgdGhlIG9yaWdpbmFsIGhvb2sgZnVuY3Rpb24gaWYgbm8gbW9jayBpcyBmb3VuZFxuICovXG5leHBvcnQgY29uc3QgY3JlYXRlTW9ja0F3YXJlSG9vayA9IChob29rTmFtZSwgb3JpZ2luYWxIb29rRnVuY3Rpb24pID0+IHtcbiAgICBjb25zdCB1c2VXcmFwcGVyID0gKC4uLmFyZ3MpID0+IHtcbiAgICAgICAgY29uc3QgbW9ja3NDb250ZXh0ID0gdXNlTW9ja3NDb250ZXh0KCk7XG4gICAgICAgIGlmICghbW9ja3NDb250ZXh0KSB7XG4gICAgICAgICAgICAvLyBJZiBubyBtb2NrcyBhcmUgcHJvdmlkZWQsIGNhbGwgdGhlIG9yaWdpbmFsIGhvb2sgZnVuY3Rpb25cbiAgICAgICAgICAgIHJldHVybiBvcmlnaW5hbEhvb2tGdW5jdGlvbiguLi5hcmdzKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCB7IG1vY2tzIH0gPSBtb2Nrc0NvbnRleHQ7XG4gICAgICAgIGNvbnN0IG1vY2tIb29rID0gbW9ja3NbaG9va05hbWVdO1xuICAgICAgICBpZiAoIW1vY2tIb29rKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYElsbGVnYWwgU3RhdGU6IE1vY2sgZm9yIGhvb2sgJHtob29rTmFtZX0gbm90IGZvdW5kLmApO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBtb2NrSG9vayguLi5hcmdzKTtcbiAgICB9O1xuICAgIHJldHVybiB1c2VXcmFwcGVyO1xufTtcbi8qKlxuICogQSBob29rIHRoYXQgcHJvdmlkZXMgYWNjZXNzIHRvIHRoZSBNb2NrcyBjb250ZXh0LlxuICogUmV0dXJucyB0aGUgbW9ja3MgY29udGV4dCB2YWx1ZSBpZiBpbnNpZGUgYSBNb2Nrc0NvbnRleHRQcm92aWRlciwgb3RoZXJ3aXNlIHJldHVybnMgbnVsbC5cbiAqXG4gKiBAcmV0dXJucyBUaGUgbW9ja3MgY29udGV4dCB2YWx1ZSBvciBudWxsIGlmIG5vdCBpbiBhIHRlc3QgZW52aXJvbm1lbnQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNb2Nrc0NvbnRleHQoKSB7XG4gICAgcmV0dXJuIHVzZUNvbnRleHQoUmVhY3RSZW5kZXJNb2Nrc0NvbnRleHQpO1xufVxuLyoqXG4gKiBBIFJlYWN0IGNvbXBvbmVudCB0aGF0IHByb3ZpZGVzIHRoZSBNb2NrcyBjb250ZXh0IHRoYXQgY2FuIGJlIHVzZWQgdG8gcHJvdmlkZSBtb2NrcyB0byB0aGUgbW9jay1hd2FyZSBob29rIGZ1bmN0aW9ucy5cbiAqXG4gKiBAcGFyYW0gY2hpbGRyZW4gVGhlIGNoaWxkcmVuIHRvIHJlbmRlci5cbiAqIEByZXR1cm5zIFRoZSBjaGlsZHJlbiB3cmFwcGVkIGluIHRoZSBNb2NrcyBjb250ZXh0IHByb3ZpZGVyLlxuICovXG5leHBvcnQgY29uc3QgTW9ja3NDb250ZXh0UHJvdmlkZXIgPSBSZWFjdFJlbmRlck1vY2tzQ29udGV4dC5Qcm92aWRlcjtcbi8vIFBsYWluIFNESyBmdW5jdGlvbnMgKG5vdCBob29rcykgY2FuIHJ1biBvdXRzaWRlIHJlbmRlciwgaW4gZXZlbnQgaGFuZGxlcnMgYW5kXG4vLyBlZmZlY3RzLCB3aGVyZSB0aGUgUmVhY3QgbW9ja3MgY29udGV4dCBjYW4ndCBiZSByZWFkLiBUaGUgdGVzdGluZyByZW5kZXJlclxuLy8gcmVnaXN0ZXJzIGl0cyBtb2NrcyBoZXJlIG9uIGV2ZXJ5IGByZW5kZXIoKWAsIHNvIHRoZSBtb3N0IHJlY2VudCByZW5kZXIgd2lucy5cbmxldCBhY3RpdmVSZW5kZXJlck1vY2tzQ29udGV4dCA9IG51bGw7XG5leHBvcnQgY29uc3Qgc2V0QWN0aXZlUmVuZGVyZXJNb2Nrc0NvbnRleHQgPSAobW9ja3NDb250ZXh0KSA9PiB7XG4gICAgYWN0aXZlUmVuZGVyZXJNb2Nrc0NvbnRleHQgPSBtb2Nrc0NvbnRleHQ7XG59O1xuLyoqXG4gKiBSZXR1cm5zIHRoZSBtb2NrcyBvZiB0aGUgbW9zdCByZWNlbnQgdGVzdGluZyBgcmVuZGVyKClgLCBvciBudWxsIG91dHNpZGUgdGhlIHRlc3RpbmcgdXRpbGl0aWVzLlxuICovXG5leHBvcnQgY29uc3QgZ2V0QWN0aXZlUmVuZGVyZXJNb2Nrc0NvbnRleHQgPSAoKSA9PiBhY3RpdmVSZW5kZXJlck1vY2tzQ29udGV4dDtcbi8qKlxuICogU3RhYmlsaXplcyBhIHZhbHVlJ3MgcmVmZXJlbmNlIGlkZW50aXR5IGFjcm9zcyByZS1yZW5kZXJzIHVzaW5nIGRlZXBcbiAqIGNvbXBhcmlzb24gdmlhIEpTT04uc3RyaW5naWZ5LlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlU3RhYmxlVmFsdWUodmFsdWUpIHtcbiAgICBjb25zdCBzdGFibGVSZWYgPSB1c2VSZWYoe1xuICAgICAgICBrZXk6IEpTT04uc3RyaW5naWZ5KHZhbHVlKSxcbiAgICAgICAgdmFsdWUsXG4gICAgfSk7XG4gICAgY29uc3Qga2V5ID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChrZXkgIT09IHN0YWJsZVJlZi5jdXJyZW50LmtleSkge1xuICAgICAgICBzdGFibGVSZWYuY3VycmVudCA9IHsga2V5LCB2YWx1ZSB9O1xuICAgIH1cbiAgICByZXR1cm4gc3RhYmxlUmVmLmN1cnJlbnQudmFsdWU7XG59XG4iLCIvKipcbiAqIEBjYXRlZ29yeSBTZXJ2ZXJsZXNzXG4gKi9cbmV4cG9ydCB2YXIgU2VydmVybGVzc0V4ZWN1dGlvblN0YXR1cztcbihmdW5jdGlvbiAoU2VydmVybGVzc0V4ZWN1dGlvblN0YXR1cykge1xuICAgIFNlcnZlcmxlc3NFeGVjdXRpb25TdGF0dXNbXCJTdWNjZXNzXCJdID0gXCJTVUNDRVNTXCI7XG4gICAgU2VydmVybGVzc0V4ZWN1dGlvblN0YXR1c1tcIkVycm9yXCJdID0gXCJFUlJPUlwiO1xufSkoU2VydmVybGVzc0V4ZWN1dGlvblN0YXR1cyB8fCAoU2VydmVybGVzc0V4ZWN1dGlvblN0YXR1cyA9IHt9KSk7XG4iLCIvKipcbiAqIEBsaWNlbnNlIFJlYWN0XG4gKiByZWFjdC1qc3gtcnVudGltZS5kZXZlbG9wbWVudC5qc1xuICpcbiAqIENvcHlyaWdodCAoYykgRmFjZWJvb2ssIEluYy4gYW5kIGl0cyBhZmZpbGlhdGVzLlxuICpcbiAqIFRoaXMgc291cmNlIGNvZGUgaXMgbGljZW5zZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlIGZvdW5kIGluIHRoZVxuICogTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuICovXG5cbid1c2Ugc3RyaWN0JztcblxuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikge1xuICAoZnVuY3Rpb24oKSB7XG4ndXNlIHN0cmljdCc7XG5cbnZhciBSZWFjdCA9IHJlcXVpcmUoJ3JlYWN0Jyk7XG5cbi8vIEFUVEVOVElPTlxuLy8gV2hlbiBhZGRpbmcgbmV3IHN5bWJvbHMgdG8gdGhpcyBmaWxlLFxuLy8gUGxlYXNlIGNvbnNpZGVyIGFsc28gYWRkaW5nIHRvICdyZWFjdC1kZXZ0b29scy1zaGFyZWQvc3JjL2JhY2tlbmQvUmVhY3RTeW1ib2xzJ1xuLy8gVGhlIFN5bWJvbCB1c2VkIHRvIHRhZyB0aGUgUmVhY3RFbGVtZW50LWxpa2UgdHlwZXMuXG52YXIgUkVBQ1RfRUxFTUVOVF9UWVBFID0gU3ltYm9sLmZvcigncmVhY3QuZWxlbWVudCcpO1xudmFyIFJFQUNUX1BPUlRBTF9UWVBFID0gU3ltYm9sLmZvcigncmVhY3QucG9ydGFsJyk7XG52YXIgUkVBQ1RfRlJBR01FTlRfVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0LmZyYWdtZW50Jyk7XG52YXIgUkVBQ1RfU1RSSUNUX01PREVfVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0LnN0cmljdF9tb2RlJyk7XG52YXIgUkVBQ1RfUFJPRklMRVJfVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0LnByb2ZpbGVyJyk7XG52YXIgUkVBQ1RfUFJPVklERVJfVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0LnByb3ZpZGVyJyk7XG52YXIgUkVBQ1RfQ09OVEVYVF9UWVBFID0gU3ltYm9sLmZvcigncmVhY3QuY29udGV4dCcpO1xudmFyIFJFQUNUX0ZPUldBUkRfUkVGX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5mb3J3YXJkX3JlZicpO1xudmFyIFJFQUNUX1NVU1BFTlNFX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5zdXNwZW5zZScpO1xudmFyIFJFQUNUX1NVU1BFTlNFX0xJU1RfVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0LnN1c3BlbnNlX2xpc3QnKTtcbnZhciBSRUFDVF9NRU1PX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5tZW1vJyk7XG52YXIgUkVBQ1RfTEFaWV9UWVBFID0gU3ltYm9sLmZvcigncmVhY3QubGF6eScpO1xudmFyIFJFQUNUX09GRlNDUkVFTl9UWVBFID0gU3ltYm9sLmZvcigncmVhY3Qub2Zmc2NyZWVuJyk7XG52YXIgTUFZQkVfSVRFUkFUT1JfU1lNQk9MID0gU3ltYm9sLml0ZXJhdG9yO1xudmFyIEZBVVhfSVRFUkFUT1JfU1lNQk9MID0gJ0BAaXRlcmF0b3InO1xuZnVuY3Rpb24gZ2V0SXRlcmF0b3JGbihtYXliZUl0ZXJhYmxlKSB7XG4gIGlmIChtYXliZUl0ZXJhYmxlID09PSBudWxsIHx8IHR5cGVvZiBtYXliZUl0ZXJhYmxlICE9PSAnb2JqZWN0Jykge1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgdmFyIG1heWJlSXRlcmF0b3IgPSBNQVlCRV9JVEVSQVRPUl9TWU1CT0wgJiYgbWF5YmVJdGVyYWJsZVtNQVlCRV9JVEVSQVRPUl9TWU1CT0xdIHx8IG1heWJlSXRlcmFibGVbRkFVWF9JVEVSQVRPUl9TWU1CT0xdO1xuXG4gIGlmICh0eXBlb2YgbWF5YmVJdGVyYXRvciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgIHJldHVybiBtYXliZUl0ZXJhdG9yO1xuICB9XG5cbiAgcmV0dXJuIG51bGw7XG59XG5cbnZhciBSZWFjdFNoYXJlZEludGVybmFscyA9IFJlYWN0Ll9fU0VDUkVUX0lOVEVSTkFMU19ET19OT1RfVVNFX09SX1lPVV9XSUxMX0JFX0ZJUkVEO1xuXG5mdW5jdGlvbiBlcnJvcihmb3JtYXQpIHtcbiAge1xuICAgIHtcbiAgICAgIGZvciAodmFyIF9sZW4yID0gYXJndW1lbnRzLmxlbmd0aCwgYXJncyA9IG5ldyBBcnJheShfbGVuMiA+IDEgPyBfbGVuMiAtIDEgOiAwKSwgX2tleTIgPSAxOyBfa2V5MiA8IF9sZW4yOyBfa2V5MisrKSB7XG4gICAgICAgIGFyZ3NbX2tleTIgLSAxXSA9IGFyZ3VtZW50c1tfa2V5Ml07XG4gICAgICB9XG5cbiAgICAgIHByaW50V2FybmluZygnZXJyb3InLCBmb3JtYXQsIGFyZ3MpO1xuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBwcmludFdhcm5pbmcobGV2ZWwsIGZvcm1hdCwgYXJncykge1xuICAvLyBXaGVuIGNoYW5naW5nIHRoaXMgbG9naWMsIHlvdSBtaWdodCB3YW50IHRvIGFsc29cbiAgLy8gdXBkYXRlIGNvbnNvbGVXaXRoU3RhY2tEZXYud3d3LmpzIGFzIHdlbGwuXG4gIHtcbiAgICB2YXIgUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZSA9IFJlYWN0U2hhcmVkSW50ZXJuYWxzLlJlYWN0RGVidWdDdXJyZW50RnJhbWU7XG4gICAgdmFyIHN0YWNrID0gUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZS5nZXRTdGFja0FkZGVuZHVtKCk7XG5cbiAgICBpZiAoc3RhY2sgIT09ICcnKSB7XG4gICAgICBmb3JtYXQgKz0gJyVzJztcbiAgICAgIGFyZ3MgPSBhcmdzLmNvbmNhdChbc3RhY2tdKTtcbiAgICB9IC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1pbnRlcm5hbC9zYWZlLXN0cmluZy1jb2VyY2lvblxuXG5cbiAgICB2YXIgYXJnc1dpdGhGb3JtYXQgPSBhcmdzLm1hcChmdW5jdGlvbiAoaXRlbSkge1xuICAgICAgcmV0dXJuIFN0cmluZyhpdGVtKTtcbiAgICB9KTsgLy8gQ2FyZWZ1bDogUk4gY3VycmVudGx5IGRlcGVuZHMgb24gdGhpcyBwcmVmaXhcblxuICAgIGFyZ3NXaXRoRm9ybWF0LnVuc2hpZnQoJ1dhcm5pbmc6ICcgKyBmb3JtYXQpOyAvLyBXZSBpbnRlbnRpb25hbGx5IGRvbid0IHVzZSBzcHJlYWQgKG9yIC5hcHBseSkgZGlyZWN0bHkgYmVjYXVzZSBpdFxuICAgIC8vIGJyZWFrcyBJRTk6IGh0dHBzOi8vZ2l0aHViLmNvbS9mYWNlYm9vay9yZWFjdC9pc3N1ZXMvMTM2MTBcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaW50ZXJuYWwvbm8tcHJvZHVjdGlvbi1sb2dnaW5nXG5cbiAgICBGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHkuY2FsbChjb25zb2xlW2xldmVsXSwgY29uc29sZSwgYXJnc1dpdGhGb3JtYXQpO1xuICB9XG59XG5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbnZhciBlbmFibGVTY29wZUFQSSA9IGZhbHNlOyAvLyBFeHBlcmltZW50YWwgQ3JlYXRlIEV2ZW50IEhhbmRsZSBBUEkuXG52YXIgZW5hYmxlQ2FjaGVFbGVtZW50ID0gZmFsc2U7XG52YXIgZW5hYmxlVHJhbnNpdGlvblRyYWNpbmcgPSBmYWxzZTsgLy8gTm8ga25vd24gYnVncywgYnV0IG5lZWRzIHBlcmZvcm1hbmNlIHRlc3RpbmdcblxudmFyIGVuYWJsZUxlZ2FjeUhpZGRlbiA9IGZhbHNlOyAvLyBFbmFibGVzIHVuc3RhYmxlX2F2b2lkVGhpc0ZhbGxiYWNrIGZlYXR1cmUgaW4gRmliZXJcbi8vIHN0dWZmLiBJbnRlbmRlZCB0byBlbmFibGUgUmVhY3QgY29yZSBtZW1iZXJzIHRvIG1vcmUgZWFzaWx5IGRlYnVnIHNjaGVkdWxpbmdcbi8vIGlzc3VlcyBpbiBERVYgYnVpbGRzLlxuXG52YXIgZW5hYmxlRGVidWdUcmFjaW5nID0gZmFsc2U7IC8vIFRyYWNrIHdoaWNoIEZpYmVyKHMpIHNjaGVkdWxlIHJlbmRlciB3b3JrLlxuXG52YXIgUkVBQ1RfTU9EVUxFX1JFRkVSRU5DRTtcblxue1xuICBSRUFDVF9NT0RVTEVfUkVGRVJFTkNFID0gU3ltYm9sLmZvcigncmVhY3QubW9kdWxlLnJlZmVyZW5jZScpO1xufVxuXG5mdW5jdGlvbiBpc1ZhbGlkRWxlbWVudFR5cGUodHlwZSkge1xuICBpZiAodHlwZW9mIHR5cGUgPT09ICdzdHJpbmcnIHx8IHR5cGVvZiB0eXBlID09PSAnZnVuY3Rpb24nKSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0gLy8gTm90ZTogdHlwZW9mIG1pZ2h0IGJlIG90aGVyIHRoYW4gJ3N5bWJvbCcgb3IgJ251bWJlcicgKGUuZy4gaWYgaXQncyBhIHBvbHlmaWxsKS5cblxuXG4gIGlmICh0eXBlID09PSBSRUFDVF9GUkFHTUVOVF9UWVBFIHx8IHR5cGUgPT09IFJFQUNUX1BST0ZJTEVSX1RZUEUgfHwgZW5hYmxlRGVidWdUcmFjaW5nICB8fCB0eXBlID09PSBSRUFDVF9TVFJJQ1RfTU9ERV9UWVBFIHx8IHR5cGUgPT09IFJFQUNUX1NVU1BFTlNFX1RZUEUgfHwgdHlwZSA9PT0gUkVBQ1RfU1VTUEVOU0VfTElTVF9UWVBFIHx8IGVuYWJsZUxlZ2FjeUhpZGRlbiAgfHwgdHlwZSA9PT0gUkVBQ1RfT0ZGU0NSRUVOX1RZUEUgfHwgZW5hYmxlU2NvcGVBUEkgIHx8IGVuYWJsZUNhY2hlRWxlbWVudCAgfHwgZW5hYmxlVHJhbnNpdGlvblRyYWNpbmcgKSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBpZiAodHlwZW9mIHR5cGUgPT09ICdvYmplY3QnICYmIHR5cGUgIT09IG51bGwpIHtcbiAgICBpZiAodHlwZS4kJHR5cGVvZiA9PT0gUkVBQ1RfTEFaWV9UWVBFIHx8IHR5cGUuJCR0eXBlb2YgPT09IFJFQUNUX01FTU9fVFlQRSB8fCB0eXBlLiQkdHlwZW9mID09PSBSRUFDVF9QUk9WSURFUl9UWVBFIHx8IHR5cGUuJCR0eXBlb2YgPT09IFJFQUNUX0NPTlRFWFRfVFlQRSB8fCB0eXBlLiQkdHlwZW9mID09PSBSRUFDVF9GT1JXQVJEX1JFRl9UWVBFIHx8IC8vIFRoaXMgbmVlZHMgdG8gaW5jbHVkZSBhbGwgcG9zc2libGUgbW9kdWxlIHJlZmVyZW5jZSBvYmplY3RcbiAgICAvLyB0eXBlcyBzdXBwb3J0ZWQgYnkgYW55IEZsaWdodCBjb25maWd1cmF0aW9uIGFueXdoZXJlIHNpbmNlXG4gICAgLy8gd2UgZG9uJ3Qga25vdyB3aGljaCBGbGlnaHQgYnVpbGQgdGhpcyB3aWxsIGVuZCB1cCBiZWluZyB1c2VkXG4gICAgLy8gd2l0aC5cbiAgICB0eXBlLiQkdHlwZW9mID09PSBSRUFDVF9NT0RVTEVfUkVGRVJFTkNFIHx8IHR5cGUuZ2V0TW9kdWxlSWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBnZXRXcmFwcGVkTmFtZShvdXRlclR5cGUsIGlubmVyVHlwZSwgd3JhcHBlck5hbWUpIHtcbiAgdmFyIGRpc3BsYXlOYW1lID0gb3V0ZXJUeXBlLmRpc3BsYXlOYW1lO1xuXG4gIGlmIChkaXNwbGF5TmFtZSkge1xuICAgIHJldHVybiBkaXNwbGF5TmFtZTtcbiAgfVxuXG4gIHZhciBmdW5jdGlvbk5hbWUgPSBpbm5lclR5cGUuZGlzcGxheU5hbWUgfHwgaW5uZXJUeXBlLm5hbWUgfHwgJyc7XG4gIHJldHVybiBmdW5jdGlvbk5hbWUgIT09ICcnID8gd3JhcHBlck5hbWUgKyBcIihcIiArIGZ1bmN0aW9uTmFtZSArIFwiKVwiIDogd3JhcHBlck5hbWU7XG59IC8vIEtlZXAgaW4gc3luYyB3aXRoIHJlYWN0LXJlY29uY2lsZXIvZ2V0Q29tcG9uZW50TmFtZUZyb21GaWJlclxuXG5cbmZ1bmN0aW9uIGdldENvbnRleHROYW1lKHR5cGUpIHtcbiAgcmV0dXJuIHR5cGUuZGlzcGxheU5hbWUgfHwgJ0NvbnRleHQnO1xufSAvLyBOb3RlIHRoYXQgdGhlIHJlY29uY2lsZXIgcGFja2FnZSBzaG91bGQgZ2VuZXJhbGx5IHByZWZlciB0byB1c2UgZ2V0Q29tcG9uZW50TmFtZUZyb21GaWJlcigpIGluc3RlYWQuXG5cblxuZnVuY3Rpb24gZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKHR5cGUpIHtcbiAgaWYgKHR5cGUgPT0gbnVsbCkge1xuICAgIC8vIEhvc3Qgcm9vdCwgdGV4dCBub2RlIG9yIGp1c3QgaW52YWxpZCB0eXBlLlxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAge1xuICAgIGlmICh0eXBlb2YgdHlwZS50YWcgPT09ICdudW1iZXInKSB7XG4gICAgICBlcnJvcignUmVjZWl2ZWQgYW4gdW5leHBlY3RlZCBvYmplY3QgaW4gZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKCkuICcgKyAnVGhpcyBpcyBsaWtlbHkgYSBidWcgaW4gUmVhY3QuIFBsZWFzZSBmaWxlIGFuIGlzc3VlLicpO1xuICAgIH1cbiAgfVxuXG4gIGlmICh0eXBlb2YgdHlwZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgIHJldHVybiB0eXBlLmRpc3BsYXlOYW1lIHx8IHR5cGUubmFtZSB8fCBudWxsO1xuICB9XG5cbiAgaWYgKHR5cGVvZiB0eXBlID09PSAnc3RyaW5nJykge1xuICAgIHJldHVybiB0eXBlO1xuICB9XG5cbiAgc3dpdGNoICh0eXBlKSB7XG4gICAgY2FzZSBSRUFDVF9GUkFHTUVOVF9UWVBFOlxuICAgICAgcmV0dXJuICdGcmFnbWVudCc7XG5cbiAgICBjYXNlIFJFQUNUX1BPUlRBTF9UWVBFOlxuICAgICAgcmV0dXJuICdQb3J0YWwnO1xuXG4gICAgY2FzZSBSRUFDVF9QUk9GSUxFUl9UWVBFOlxuICAgICAgcmV0dXJuICdQcm9maWxlcic7XG5cbiAgICBjYXNlIFJFQUNUX1NUUklDVF9NT0RFX1RZUEU6XG4gICAgICByZXR1cm4gJ1N0cmljdE1vZGUnO1xuXG4gICAgY2FzZSBSRUFDVF9TVVNQRU5TRV9UWVBFOlxuICAgICAgcmV0dXJuICdTdXNwZW5zZSc7XG5cbiAgICBjYXNlIFJFQUNUX1NVU1BFTlNFX0xJU1RfVFlQRTpcbiAgICAgIHJldHVybiAnU3VzcGVuc2VMaXN0JztcblxuICB9XG5cbiAgaWYgKHR5cGVvZiB0eXBlID09PSAnb2JqZWN0Jykge1xuICAgIHN3aXRjaCAodHlwZS4kJHR5cGVvZikge1xuICAgICAgY2FzZSBSRUFDVF9DT05URVhUX1RZUEU6XG4gICAgICAgIHZhciBjb250ZXh0ID0gdHlwZTtcbiAgICAgICAgcmV0dXJuIGdldENvbnRleHROYW1lKGNvbnRleHQpICsgJy5Db25zdW1lcic7XG5cbiAgICAgIGNhc2UgUkVBQ1RfUFJPVklERVJfVFlQRTpcbiAgICAgICAgdmFyIHByb3ZpZGVyID0gdHlwZTtcbiAgICAgICAgcmV0dXJuIGdldENvbnRleHROYW1lKHByb3ZpZGVyLl9jb250ZXh0KSArICcuUHJvdmlkZXInO1xuXG4gICAgICBjYXNlIFJFQUNUX0ZPUldBUkRfUkVGX1RZUEU6XG4gICAgICAgIHJldHVybiBnZXRXcmFwcGVkTmFtZSh0eXBlLCB0eXBlLnJlbmRlciwgJ0ZvcndhcmRSZWYnKTtcblxuICAgICAgY2FzZSBSRUFDVF9NRU1PX1RZUEU6XG4gICAgICAgIHZhciBvdXRlck5hbWUgPSB0eXBlLmRpc3BsYXlOYW1lIHx8IG51bGw7XG5cbiAgICAgICAgaWYgKG91dGVyTmFtZSAhPT0gbnVsbCkge1xuICAgICAgICAgIHJldHVybiBvdXRlck5hbWU7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKHR5cGUudHlwZSkgfHwgJ01lbW8nO1xuXG4gICAgICBjYXNlIFJFQUNUX0xBWllfVFlQRTpcbiAgICAgICAge1xuICAgICAgICAgIHZhciBsYXp5Q29tcG9uZW50ID0gdHlwZTtcbiAgICAgICAgICB2YXIgcGF5bG9hZCA9IGxhenlDb21wb25lbnQuX3BheWxvYWQ7XG4gICAgICAgICAgdmFyIGluaXQgPSBsYXp5Q29tcG9uZW50Ll9pbml0O1xuXG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHJldHVybiBnZXRDb21wb25lbnROYW1lRnJvbVR5cGUoaW5pdChwYXlsb2FkKSk7XG4gICAgICAgICAgfSBjYXRjaCAoeCkge1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1mYWxsdGhyb3VnaFxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG52YXIgYXNzaWduID0gT2JqZWN0LmFzc2lnbjtcblxuLy8gSGVscGVycyB0byBwYXRjaCBjb25zb2xlLmxvZ3MgdG8gYXZvaWQgbG9nZ2luZyBkdXJpbmcgc2lkZS1lZmZlY3QgZnJlZVxuLy8gcmVwbGF5aW5nIG9uIHJlbmRlciBmdW5jdGlvbi4gVGhpcyBjdXJyZW50bHkgb25seSBwYXRjaGVzIHRoZSBvYmplY3Rcbi8vIGxhemlseSB3aGljaCB3b24ndCBjb3ZlciBpZiB0aGUgbG9nIGZ1bmN0aW9uIHdhcyBleHRyYWN0ZWQgZWFnZXJseS5cbi8vIFdlIGNvdWxkIGFsc28gZWFnZXJseSBwYXRjaCB0aGUgbWV0aG9kLlxudmFyIGRpc2FibGVkRGVwdGggPSAwO1xudmFyIHByZXZMb2c7XG52YXIgcHJldkluZm87XG52YXIgcHJldldhcm47XG52YXIgcHJldkVycm9yO1xudmFyIHByZXZHcm91cDtcbnZhciBwcmV2R3JvdXBDb2xsYXBzZWQ7XG52YXIgcHJldkdyb3VwRW5kO1xuXG5mdW5jdGlvbiBkaXNhYmxlZExvZygpIHt9XG5cbmRpc2FibGVkTG9nLl9fcmVhY3REaXNhYmxlZExvZyA9IHRydWU7XG5mdW5jdGlvbiBkaXNhYmxlTG9ncygpIHtcbiAge1xuICAgIGlmIChkaXNhYmxlZERlcHRoID09PSAwKSB7XG4gICAgICAvKiBlc2xpbnQtZGlzYWJsZSByZWFjdC1pbnRlcm5hbC9uby1wcm9kdWN0aW9uLWxvZ2dpbmcgKi9cbiAgICAgIHByZXZMb2cgPSBjb25zb2xlLmxvZztcbiAgICAgIHByZXZJbmZvID0gY29uc29sZS5pbmZvO1xuICAgICAgcHJldldhcm4gPSBjb25zb2xlLndhcm47XG4gICAgICBwcmV2RXJyb3IgPSBjb25zb2xlLmVycm9yO1xuICAgICAgcHJldkdyb3VwID0gY29uc29sZS5ncm91cDtcbiAgICAgIHByZXZHcm91cENvbGxhcHNlZCA9IGNvbnNvbGUuZ3JvdXBDb2xsYXBzZWQ7XG4gICAgICBwcmV2R3JvdXBFbmQgPSBjb25zb2xlLmdyb3VwRW5kOyAvLyBodHRwczovL2dpdGh1Yi5jb20vZmFjZWJvb2svcmVhY3QvaXNzdWVzLzE5MDk5XG5cbiAgICAgIHZhciBwcm9wcyA9IHtcbiAgICAgICAgY29uZmlndXJhYmxlOiB0cnVlLFxuICAgICAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgICAgICB2YWx1ZTogZGlzYWJsZWRMb2csXG4gICAgICAgIHdyaXRhYmxlOiB0cnVlXG4gICAgICB9OyAvLyAkRmxvd0ZpeE1lIEZsb3cgdGhpbmtzIGNvbnNvbGUgaXMgaW1tdXRhYmxlLlxuXG4gICAgICBPYmplY3QuZGVmaW5lUHJvcGVydGllcyhjb25zb2xlLCB7XG4gICAgICAgIGluZm86IHByb3BzLFxuICAgICAgICBsb2c6IHByb3BzLFxuICAgICAgICB3YXJuOiBwcm9wcyxcbiAgICAgICAgZXJyb3I6IHByb3BzLFxuICAgICAgICBncm91cDogcHJvcHMsXG4gICAgICAgIGdyb3VwQ29sbGFwc2VkOiBwcm9wcyxcbiAgICAgICAgZ3JvdXBFbmQ6IHByb3BzXG4gICAgICB9KTtcbiAgICAgIC8qIGVzbGludC1lbmFibGUgcmVhY3QtaW50ZXJuYWwvbm8tcHJvZHVjdGlvbi1sb2dnaW5nICovXG4gICAgfVxuXG4gICAgZGlzYWJsZWREZXB0aCsrO1xuICB9XG59XG5mdW5jdGlvbiByZWVuYWJsZUxvZ3MoKSB7XG4gIHtcbiAgICBkaXNhYmxlZERlcHRoLS07XG5cbiAgICBpZiAoZGlzYWJsZWREZXB0aCA9PT0gMCkge1xuICAgICAgLyogZXNsaW50LWRpc2FibGUgcmVhY3QtaW50ZXJuYWwvbm8tcHJvZHVjdGlvbi1sb2dnaW5nICovXG4gICAgICB2YXIgcHJvcHMgPSB7XG4gICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICAgICAgZW51bWVyYWJsZTogdHJ1ZSxcbiAgICAgICAgd3JpdGFibGU6IHRydWVcbiAgICAgIH07IC8vICRGbG93Rml4TWUgRmxvdyB0aGlua3MgY29uc29sZSBpcyBpbW11dGFibGUuXG5cbiAgICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0aWVzKGNvbnNvbGUsIHtcbiAgICAgICAgbG9nOiBhc3NpZ24oe30sIHByb3BzLCB7XG4gICAgICAgICAgdmFsdWU6IHByZXZMb2dcbiAgICAgICAgfSksXG4gICAgICAgIGluZm86IGFzc2lnbih7fSwgcHJvcHMsIHtcbiAgICAgICAgICB2YWx1ZTogcHJldkluZm9cbiAgICAgICAgfSksXG4gICAgICAgIHdhcm46IGFzc2lnbih7fSwgcHJvcHMsIHtcbiAgICAgICAgICB2YWx1ZTogcHJldldhcm5cbiAgICAgICAgfSksXG4gICAgICAgIGVycm9yOiBhc3NpZ24oe30sIHByb3BzLCB7XG4gICAgICAgICAgdmFsdWU6IHByZXZFcnJvclxuICAgICAgICB9KSxcbiAgICAgICAgZ3JvdXA6IGFzc2lnbih7fSwgcHJvcHMsIHtcbiAgICAgICAgICB2YWx1ZTogcHJldkdyb3VwXG4gICAgICAgIH0pLFxuICAgICAgICBncm91cENvbGxhcHNlZDogYXNzaWduKHt9LCBwcm9wcywge1xuICAgICAgICAgIHZhbHVlOiBwcmV2R3JvdXBDb2xsYXBzZWRcbiAgICAgICAgfSksXG4gICAgICAgIGdyb3VwRW5kOiBhc3NpZ24oe30sIHByb3BzLCB7XG4gICAgICAgICAgdmFsdWU6IHByZXZHcm91cEVuZFxuICAgICAgICB9KVxuICAgICAgfSk7XG4gICAgICAvKiBlc2xpbnQtZW5hYmxlIHJlYWN0LWludGVybmFsL25vLXByb2R1Y3Rpb24tbG9nZ2luZyAqL1xuICAgIH1cblxuICAgIGlmIChkaXNhYmxlZERlcHRoIDwgMCkge1xuICAgICAgZXJyb3IoJ2Rpc2FibGVkRGVwdGggZmVsbCBiZWxvdyB6ZXJvLiAnICsgJ1RoaXMgaXMgYSBidWcgaW4gUmVhY3QuIFBsZWFzZSBmaWxlIGFuIGlzc3VlLicpO1xuICAgIH1cbiAgfVxufVxuXG52YXIgUmVhY3RDdXJyZW50RGlzcGF0Y2hlciA9IFJlYWN0U2hhcmVkSW50ZXJuYWxzLlJlYWN0Q3VycmVudERpc3BhdGNoZXI7XG52YXIgcHJlZml4O1xuZnVuY3Rpb24gZGVzY3JpYmVCdWlsdEluQ29tcG9uZW50RnJhbWUobmFtZSwgc291cmNlLCBvd25lckZuKSB7XG4gIHtcbiAgICBpZiAocHJlZml4ID09PSB1bmRlZmluZWQpIHtcbiAgICAgIC8vIEV4dHJhY3QgdGhlIFZNIHNwZWNpZmljIHByZWZpeCB1c2VkIGJ5IGVhY2ggbGluZS5cbiAgICAgIHRyeSB7XG4gICAgICAgIHRocm93IEVycm9yKCk7XG4gICAgICB9IGNhdGNoICh4KSB7XG4gICAgICAgIHZhciBtYXRjaCA9IHguc3RhY2sudHJpbSgpLm1hdGNoKC9cXG4oICooYXQgKT8pLyk7XG4gICAgICAgIHByZWZpeCA9IG1hdGNoICYmIG1hdGNoWzFdIHx8ICcnO1xuICAgICAgfVxuICAgIH0gLy8gV2UgdXNlIHRoZSBwcmVmaXggdG8gZW5zdXJlIG91ciBzdGFja3MgbGluZSB1cCB3aXRoIG5hdGl2ZSBzdGFjayBmcmFtZXMuXG5cblxuICAgIHJldHVybiAnXFxuJyArIHByZWZpeCArIG5hbWU7XG4gIH1cbn1cbnZhciByZWVudHJ5ID0gZmFsc2U7XG52YXIgY29tcG9uZW50RnJhbWVDYWNoZTtcblxue1xuICB2YXIgUG9zc2libHlXZWFrTWFwID0gdHlwZW9mIFdlYWtNYXAgPT09ICdmdW5jdGlvbicgPyBXZWFrTWFwIDogTWFwO1xuICBjb21wb25lbnRGcmFtZUNhY2hlID0gbmV3IFBvc3NpYmx5V2Vha01hcCgpO1xufVxuXG5mdW5jdGlvbiBkZXNjcmliZU5hdGl2ZUNvbXBvbmVudEZyYW1lKGZuLCBjb25zdHJ1Y3QpIHtcbiAgLy8gSWYgc29tZXRoaW5nIGFza2VkIGZvciBhIHN0YWNrIGluc2lkZSBhIGZha2UgcmVuZGVyLCBpdCBzaG91bGQgZ2V0IGlnbm9yZWQuXG4gIGlmICggIWZuIHx8IHJlZW50cnkpIHtcbiAgICByZXR1cm4gJyc7XG4gIH1cblxuICB7XG4gICAgdmFyIGZyYW1lID0gY29tcG9uZW50RnJhbWVDYWNoZS5nZXQoZm4pO1xuXG4gICAgaWYgKGZyYW1lICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHJldHVybiBmcmFtZTtcbiAgICB9XG4gIH1cblxuICB2YXIgY29udHJvbDtcbiAgcmVlbnRyeSA9IHRydWU7XG4gIHZhciBwcmV2aW91c1ByZXBhcmVTdGFja1RyYWNlID0gRXJyb3IucHJlcGFyZVN0YWNrVHJhY2U7IC8vICRGbG93Rml4TWUgSXQgZG9lcyBhY2NlcHQgdW5kZWZpbmVkLlxuXG4gIEVycm9yLnByZXBhcmVTdGFja1RyYWNlID0gdW5kZWZpbmVkO1xuICB2YXIgcHJldmlvdXNEaXNwYXRjaGVyO1xuXG4gIHtcbiAgICBwcmV2aW91c0Rpc3BhdGNoZXIgPSBSZWFjdEN1cnJlbnREaXNwYXRjaGVyLmN1cnJlbnQ7IC8vIFNldCB0aGUgZGlzcGF0Y2hlciBpbiBERVYgYmVjYXVzZSB0aGlzIG1pZ2h0IGJlIGNhbGwgaW4gdGhlIHJlbmRlciBmdW5jdGlvblxuICAgIC8vIGZvciB3YXJuaW5ncy5cblxuICAgIFJlYWN0Q3VycmVudERpc3BhdGNoZXIuY3VycmVudCA9IG51bGw7XG4gICAgZGlzYWJsZUxvZ3MoKTtcbiAgfVxuXG4gIHRyeSB7XG4gICAgLy8gVGhpcyBzaG91bGQgdGhyb3cuXG4gICAgaWYgKGNvbnN0cnVjdCkge1xuICAgICAgLy8gU29tZXRoaW5nIHNob3VsZCBiZSBzZXR0aW5nIHRoZSBwcm9wcyBpbiB0aGUgY29uc3RydWN0b3IuXG4gICAgICB2YXIgRmFrZSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdGhyb3cgRXJyb3IoKTtcbiAgICAgIH07IC8vICRGbG93Rml4TWVcblxuXG4gICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoRmFrZS5wcm90b3R5cGUsICdwcm9wcycsIHtcbiAgICAgICAgc2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgLy8gV2UgdXNlIGEgdGhyb3dpbmcgc2V0dGVyIGluc3RlYWQgb2YgZnJvemVuIG9yIG5vbi13cml0YWJsZSBwcm9wc1xuICAgICAgICAgIC8vIGJlY2F1c2UgdGhhdCB3b24ndCB0aHJvdyBpbiBhIG5vbi1zdHJpY3QgbW9kZSBmdW5jdGlvbi5cbiAgICAgICAgICB0aHJvdyBFcnJvcigpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgaWYgKHR5cGVvZiBSZWZsZWN0ID09PSAnb2JqZWN0JyAmJiBSZWZsZWN0LmNvbnN0cnVjdCkge1xuICAgICAgICAvLyBXZSBjb25zdHJ1Y3QgYSBkaWZmZXJlbnQgY29udHJvbCBmb3IgdGhpcyBjYXNlIHRvIGluY2x1ZGUgYW55IGV4dHJhXG4gICAgICAgIC8vIGZyYW1lcyBhZGRlZCBieSB0aGUgY29uc3RydWN0IGNhbGwuXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgUmVmbGVjdC5jb25zdHJ1Y3QoRmFrZSwgW10pO1xuICAgICAgICB9IGNhdGNoICh4KSB7XG4gICAgICAgICAgY29udHJvbCA9IHg7XG4gICAgICAgIH1cblxuICAgICAgICBSZWZsZWN0LmNvbnN0cnVjdChmbiwgW10sIEZha2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBGYWtlLmNhbGwoKTtcbiAgICAgICAgfSBjYXRjaCAoeCkge1xuICAgICAgICAgIGNvbnRyb2wgPSB4O1xuICAgICAgICB9XG5cbiAgICAgICAgZm4uY2FsbChGYWtlLnByb3RvdHlwZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHRocm93IEVycm9yKCk7XG4gICAgICB9IGNhdGNoICh4KSB7XG4gICAgICAgIGNvbnRyb2wgPSB4O1xuICAgICAgfVxuXG4gICAgICBmbigpO1xuICAgIH1cbiAgfSBjYXRjaCAoc2FtcGxlKSB7XG4gICAgLy8gVGhpcyBpcyBpbmxpbmVkIG1hbnVhbGx5IGJlY2F1c2UgY2xvc3VyZSBkb2Vzbid0IGRvIGl0IGZvciB1cy5cbiAgICBpZiAoc2FtcGxlICYmIGNvbnRyb2wgJiYgdHlwZW9mIHNhbXBsZS5zdGFjayA9PT0gJ3N0cmluZycpIHtcbiAgICAgIC8vIFRoaXMgZXh0cmFjdHMgdGhlIGZpcnN0IGZyYW1lIGZyb20gdGhlIHNhbXBsZSB0aGF0IGlzbid0IGFsc28gaW4gdGhlIGNvbnRyb2wuXG4gICAgICAvLyBTa2lwcGluZyBvbmUgZnJhbWUgdGhhdCB3ZSBhc3N1bWUgaXMgdGhlIGZyYW1lIHRoYXQgY2FsbHMgdGhlIHR3by5cbiAgICAgIHZhciBzYW1wbGVMaW5lcyA9IHNhbXBsZS5zdGFjay5zcGxpdCgnXFxuJyk7XG4gICAgICB2YXIgY29udHJvbExpbmVzID0gY29udHJvbC5zdGFjay5zcGxpdCgnXFxuJyk7XG4gICAgICB2YXIgcyA9IHNhbXBsZUxpbmVzLmxlbmd0aCAtIDE7XG4gICAgICB2YXIgYyA9IGNvbnRyb2xMaW5lcy5sZW5ndGggLSAxO1xuXG4gICAgICB3aGlsZSAocyA+PSAxICYmIGMgPj0gMCAmJiBzYW1wbGVMaW5lc1tzXSAhPT0gY29udHJvbExpbmVzW2NdKSB7XG4gICAgICAgIC8vIFdlIGV4cGVjdCBhdCBsZWFzdCBvbmUgc3RhY2sgZnJhbWUgdG8gYmUgc2hhcmVkLlxuICAgICAgICAvLyBUeXBpY2FsbHkgdGhpcyB3aWxsIGJlIHRoZSByb290IG1vc3Qgb25lLiBIb3dldmVyLCBzdGFjayBmcmFtZXMgbWF5IGJlXG4gICAgICAgIC8vIGN1dCBvZmYgZHVlIHRvIG1heGltdW0gc3RhY2sgbGltaXRzLiBJbiB0aGlzIGNhc2UsIG9uZSBtYXliZSBjdXQgb2ZmXG4gICAgICAgIC8vIGVhcmxpZXIgdGhhbiB0aGUgb3RoZXIuIFdlIGFzc3VtZSB0aGF0IHRoZSBzYW1wbGUgaXMgbG9uZ2VyIG9yIHRoZSBzYW1lXG4gICAgICAgIC8vIGFuZCB0aGVyZSBmb3IgY3V0IG9mZiBlYXJsaWVyLiBTbyB3ZSBzaG91bGQgZmluZCB0aGUgcm9vdCBtb3N0IGZyYW1lIGluXG4gICAgICAgIC8vIHRoZSBzYW1wbGUgc29tZXdoZXJlIGluIHRoZSBjb250cm9sLlxuICAgICAgICBjLS07XG4gICAgICB9XG5cbiAgICAgIGZvciAoOyBzID49IDEgJiYgYyA+PSAwOyBzLS0sIGMtLSkge1xuICAgICAgICAvLyBOZXh0IHdlIGZpbmQgdGhlIGZpcnN0IG9uZSB0aGF0IGlzbid0IHRoZSBzYW1lIHdoaWNoIHNob3VsZCBiZSB0aGVcbiAgICAgICAgLy8gZnJhbWUgdGhhdCBjYWxsZWQgb3VyIHNhbXBsZSBmdW5jdGlvbiBhbmQgdGhlIGNvbnRyb2wuXG4gICAgICAgIGlmIChzYW1wbGVMaW5lc1tzXSAhPT0gY29udHJvbExpbmVzW2NdKSB7XG4gICAgICAgICAgLy8gSW4gVjgsIHRoZSBmaXJzdCBsaW5lIGlzIGRlc2NyaWJpbmcgdGhlIG1lc3NhZ2UgYnV0IG90aGVyIFZNcyBkb24ndC5cbiAgICAgICAgICAvLyBJZiB3ZSdyZSBhYm91dCB0byByZXR1cm4gdGhlIGZpcnN0IGxpbmUsIGFuZCB0aGUgY29udHJvbCBpcyBhbHNvIG9uIHRoZSBzYW1lXG4gICAgICAgICAgLy8gbGluZSwgdGhhdCdzIGEgcHJldHR5IGdvb2QgaW5kaWNhdG9yIHRoYXQgb3VyIHNhbXBsZSB0aHJldyBhdCBzYW1lIGxpbmUgYXNcbiAgICAgICAgICAvLyB0aGUgY29udHJvbC4gSS5lLiBiZWZvcmUgd2UgZW50ZXJlZCB0aGUgc2FtcGxlIGZyYW1lLiBTbyB3ZSBpZ25vcmUgdGhpcyByZXN1bHQuXG4gICAgICAgICAgLy8gVGhpcyBjYW4gaGFwcGVuIGlmIHlvdSBwYXNzZWQgYSBjbGFzcyB0byBmdW5jdGlvbiBjb21wb25lbnQsIG9yIG5vbi1mdW5jdGlvbi5cbiAgICAgICAgICBpZiAocyAhPT0gMSB8fCBjICE9PSAxKSB7XG4gICAgICAgICAgICBkbyB7XG4gICAgICAgICAgICAgIHMtLTtcbiAgICAgICAgICAgICAgYy0tOyAvLyBXZSBtYXkgc3RpbGwgaGF2ZSBzaW1pbGFyIGludGVybWVkaWF0ZSBmcmFtZXMgZnJvbSB0aGUgY29uc3RydWN0IGNhbGwuXG4gICAgICAgICAgICAgIC8vIFRoZSBuZXh0IG9uZSB0aGF0IGlzbid0IHRoZSBzYW1lIHNob3VsZCBiZSBvdXIgbWF0Y2ggdGhvdWdoLlxuXG4gICAgICAgICAgICAgIGlmIChjIDwgMCB8fCBzYW1wbGVMaW5lc1tzXSAhPT0gY29udHJvbExpbmVzW2NdKSB7XG4gICAgICAgICAgICAgICAgLy8gVjggYWRkcyBhIFwibmV3XCIgcHJlZml4IGZvciBuYXRpdmUgY2xhc3Nlcy4gTGV0J3MgcmVtb3ZlIGl0IHRvIG1ha2UgaXQgcHJldHRpZXIuXG4gICAgICAgICAgICAgICAgdmFyIF9mcmFtZSA9ICdcXG4nICsgc2FtcGxlTGluZXNbc10ucmVwbGFjZSgnIGF0IG5ldyAnLCAnIGF0ICcpOyAvLyBJZiBvdXIgY29tcG9uZW50IGZyYW1lIGlzIGxhYmVsZWQgXCI8YW5vbnltb3VzPlwiXG4gICAgICAgICAgICAgICAgLy8gYnV0IHdlIGhhdmUgYSB1c2VyLXByb3ZpZGVkIFwiZGlzcGxheU5hbWVcIlxuICAgICAgICAgICAgICAgIC8vIHNwbGljZSBpdCBpbiB0byBtYWtlIHRoZSBzdGFjayBtb3JlIHJlYWRhYmxlLlxuXG5cbiAgICAgICAgICAgICAgICBpZiAoZm4uZGlzcGxheU5hbWUgJiYgX2ZyYW1lLmluY2x1ZGVzKCc8YW5vbnltb3VzPicpKSB7XG4gICAgICAgICAgICAgICAgICBfZnJhbWUgPSBfZnJhbWUucmVwbGFjZSgnPGFub255bW91cz4nLCBmbi5kaXNwbGF5TmFtZSk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBmbiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgICAgICBjb21wb25lbnRGcmFtZUNhY2hlLnNldChmbiwgX2ZyYW1lKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IC8vIFJldHVybiB0aGUgbGluZSB3ZSBmb3VuZC5cblxuXG4gICAgICAgICAgICAgICAgcmV0dXJuIF9mcmFtZTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSB3aGlsZSAocyA+PSAxICYmIGMgPj0gMCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH0gZmluYWxseSB7XG4gICAgcmVlbnRyeSA9IGZhbHNlO1xuXG4gICAge1xuICAgICAgUmVhY3RDdXJyZW50RGlzcGF0Y2hlci5jdXJyZW50ID0gcHJldmlvdXNEaXNwYXRjaGVyO1xuICAgICAgcmVlbmFibGVMb2dzKCk7XG4gICAgfVxuXG4gICAgRXJyb3IucHJlcGFyZVN0YWNrVHJhY2UgPSBwcmV2aW91c1ByZXBhcmVTdGFja1RyYWNlO1xuICB9IC8vIEZhbGxiYWNrIHRvIGp1c3QgdXNpbmcgdGhlIG5hbWUgaWYgd2UgY291bGRuJ3QgbWFrZSBpdCB0aHJvdy5cblxuXG4gIHZhciBuYW1lID0gZm4gPyBmbi5kaXNwbGF5TmFtZSB8fCBmbi5uYW1lIDogJyc7XG4gIHZhciBzeW50aGV0aWNGcmFtZSA9IG5hbWUgPyBkZXNjcmliZUJ1aWx0SW5Db21wb25lbnRGcmFtZShuYW1lKSA6ICcnO1xuXG4gIHtcbiAgICBpZiAodHlwZW9mIGZuID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBjb21wb25lbnRGcmFtZUNhY2hlLnNldChmbiwgc3ludGhldGljRnJhbWUpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBzeW50aGV0aWNGcmFtZTtcbn1cbmZ1bmN0aW9uIGRlc2NyaWJlRnVuY3Rpb25Db21wb25lbnRGcmFtZShmbiwgc291cmNlLCBvd25lckZuKSB7XG4gIHtcbiAgICByZXR1cm4gZGVzY3JpYmVOYXRpdmVDb21wb25lbnRGcmFtZShmbiwgZmFsc2UpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNob3VsZENvbnN0cnVjdChDb21wb25lbnQpIHtcbiAgdmFyIHByb3RvdHlwZSA9IENvbXBvbmVudC5wcm90b3R5cGU7XG4gIHJldHVybiAhIShwcm90b3R5cGUgJiYgcHJvdG90eXBlLmlzUmVhY3RDb21wb25lbnQpO1xufVxuXG5mdW5jdGlvbiBkZXNjcmliZVVua25vd25FbGVtZW50VHlwZUZyYW1lSW5ERVYodHlwZSwgc291cmNlLCBvd25lckZuKSB7XG5cbiAgaWYgKHR5cGUgPT0gbnVsbCkge1xuICAgIHJldHVybiAnJztcbiAgfVxuXG4gIGlmICh0eXBlb2YgdHlwZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgIHtcbiAgICAgIHJldHVybiBkZXNjcmliZU5hdGl2ZUNvbXBvbmVudEZyYW1lKHR5cGUsIHNob3VsZENvbnN0cnVjdCh0eXBlKSk7XG4gICAgfVxuICB9XG5cbiAgaWYgKHR5cGVvZiB0eXBlID09PSAnc3RyaW5nJykge1xuICAgIHJldHVybiBkZXNjcmliZUJ1aWx0SW5Db21wb25lbnRGcmFtZSh0eXBlKTtcbiAgfVxuXG4gIHN3aXRjaCAodHlwZSkge1xuICAgIGNhc2UgUkVBQ1RfU1VTUEVOU0VfVFlQRTpcbiAgICAgIHJldHVybiBkZXNjcmliZUJ1aWx0SW5Db21wb25lbnRGcmFtZSgnU3VzcGVuc2UnKTtcblxuICAgIGNhc2UgUkVBQ1RfU1VTUEVOU0VfTElTVF9UWVBFOlxuICAgICAgcmV0dXJuIGRlc2NyaWJlQnVpbHRJbkNvbXBvbmVudEZyYW1lKCdTdXNwZW5zZUxpc3QnKTtcbiAgfVxuXG4gIGlmICh0eXBlb2YgdHlwZSA9PT0gJ29iamVjdCcpIHtcbiAgICBzd2l0Y2ggKHR5cGUuJCR0eXBlb2YpIHtcbiAgICAgIGNhc2UgUkVBQ1RfRk9SV0FSRF9SRUZfVFlQRTpcbiAgICAgICAgcmV0dXJuIGRlc2NyaWJlRnVuY3Rpb25Db21wb25lbnRGcmFtZSh0eXBlLnJlbmRlcik7XG5cbiAgICAgIGNhc2UgUkVBQ1RfTUVNT19UWVBFOlxuICAgICAgICAvLyBNZW1vIG1heSBjb250YWluIGFueSBjb21wb25lbnQgdHlwZSBzbyB3ZSByZWN1cnNpdmVseSByZXNvbHZlIGl0LlxuICAgICAgICByZXR1cm4gZGVzY3JpYmVVbmtub3duRWxlbWVudFR5cGVGcmFtZUluREVWKHR5cGUudHlwZSwgc291cmNlLCBvd25lckZuKTtcblxuICAgICAgY2FzZSBSRUFDVF9MQVpZX1RZUEU6XG4gICAgICAgIHtcbiAgICAgICAgICB2YXIgbGF6eUNvbXBvbmVudCA9IHR5cGU7XG4gICAgICAgICAgdmFyIHBheWxvYWQgPSBsYXp5Q29tcG9uZW50Ll9wYXlsb2FkO1xuICAgICAgICAgIHZhciBpbml0ID0gbGF6eUNvbXBvbmVudC5faW5pdDtcblxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAvLyBMYXp5IG1heSBjb250YWluIGFueSBjb21wb25lbnQgdHlwZSBzbyB3ZSByZWN1cnNpdmVseSByZXNvbHZlIGl0LlxuICAgICAgICAgICAgcmV0dXJuIGRlc2NyaWJlVW5rbm93bkVsZW1lbnRUeXBlRnJhbWVJbkRFVihpbml0KHBheWxvYWQpLCBzb3VyY2UsIG93bmVyRm4pO1xuICAgICAgICAgIH0gY2F0Y2ggKHgpIHt9XG4gICAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gJyc7XG59XG5cbnZhciBoYXNPd25Qcm9wZXJ0eSA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG5cbnZhciBsb2dnZWRUeXBlRmFpbHVyZXMgPSB7fTtcbnZhciBSZWFjdERlYnVnQ3VycmVudEZyYW1lID0gUmVhY3RTaGFyZWRJbnRlcm5hbHMuUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZTtcblxuZnVuY3Rpb24gc2V0Q3VycmVudGx5VmFsaWRhdGluZ0VsZW1lbnQoZWxlbWVudCkge1xuICB7XG4gICAgaWYgKGVsZW1lbnQpIHtcbiAgICAgIHZhciBvd25lciA9IGVsZW1lbnQuX293bmVyO1xuICAgICAgdmFyIHN0YWNrID0gZGVzY3JpYmVVbmtub3duRWxlbWVudFR5cGVGcmFtZUluREVWKGVsZW1lbnQudHlwZSwgZWxlbWVudC5fc291cmNlLCBvd25lciA/IG93bmVyLnR5cGUgOiBudWxsKTtcbiAgICAgIFJlYWN0RGVidWdDdXJyZW50RnJhbWUuc2V0RXh0cmFTdGFja0ZyYW1lKHN0YWNrKTtcbiAgICB9IGVsc2Uge1xuICAgICAgUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZS5zZXRFeHRyYVN0YWNrRnJhbWUobnVsbCk7XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGNoZWNrUHJvcFR5cGVzKHR5cGVTcGVjcywgdmFsdWVzLCBsb2NhdGlvbiwgY29tcG9uZW50TmFtZSwgZWxlbWVudCkge1xuICB7XG4gICAgLy8gJEZsb3dGaXhNZSBUaGlzIGlzIG9rYXkgYnV0IEZsb3cgZG9lc24ndCBrbm93IGl0LlxuICAgIHZhciBoYXMgPSBGdW5jdGlvbi5jYWxsLmJpbmQoaGFzT3duUHJvcGVydHkpO1xuXG4gICAgZm9yICh2YXIgdHlwZVNwZWNOYW1lIGluIHR5cGVTcGVjcykge1xuICAgICAgaWYgKGhhcyh0eXBlU3BlY3MsIHR5cGVTcGVjTmFtZSkpIHtcbiAgICAgICAgdmFyIGVycm9yJDEgPSB2b2lkIDA7IC8vIFByb3AgdHlwZSB2YWxpZGF0aW9uIG1heSB0aHJvdy4gSW4gY2FzZSB0aGV5IGRvLCB3ZSBkb24ndCB3YW50IHRvXG4gICAgICAgIC8vIGZhaWwgdGhlIHJlbmRlciBwaGFzZSB3aGVyZSBpdCBkaWRuJ3QgZmFpbCBiZWZvcmUuIFNvIHdlIGxvZyBpdC5cbiAgICAgICAgLy8gQWZ0ZXIgdGhlc2UgaGF2ZSBiZWVuIGNsZWFuZWQgdXAsIHdlJ2xsIGxldCB0aGVtIHRocm93LlxuXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgLy8gVGhpcyBpcyBpbnRlbnRpb25hbGx5IGFuIGludmFyaWFudCB0aGF0IGdldHMgY2F1Z2h0LiBJdCdzIHRoZSBzYW1lXG4gICAgICAgICAgLy8gYmVoYXZpb3IgYXMgd2l0aG91dCB0aGlzIHN0YXRlbWVudCBleGNlcHQgd2l0aCBhIGJldHRlciBtZXNzYWdlLlxuICAgICAgICAgIGlmICh0eXBlb2YgdHlwZVNwZWNzW3R5cGVTcGVjTmFtZV0gIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1pbnRlcm5hbC9wcm9kLWVycm9yLWNvZGVzXG4gICAgICAgICAgICB2YXIgZXJyID0gRXJyb3IoKGNvbXBvbmVudE5hbWUgfHwgJ1JlYWN0IGNsYXNzJykgKyAnOiAnICsgbG9jYXRpb24gKyAnIHR5cGUgYCcgKyB0eXBlU3BlY05hbWUgKyAnYCBpcyBpbnZhbGlkOyAnICsgJ2l0IG11c3QgYmUgYSBmdW5jdGlvbiwgdXN1YWxseSBmcm9tIHRoZSBgcHJvcC10eXBlc2AgcGFja2FnZSwgYnV0IHJlY2VpdmVkIGAnICsgdHlwZW9mIHR5cGVTcGVjc1t0eXBlU3BlY05hbWVdICsgJ2AuJyArICdUaGlzIG9mdGVuIGhhcHBlbnMgYmVjYXVzZSBvZiB0eXBvcyBzdWNoIGFzIGBQcm9wVHlwZXMuZnVuY3Rpb25gIGluc3RlYWQgb2YgYFByb3BUeXBlcy5mdW5jYC4nKTtcbiAgICAgICAgICAgIGVyci5uYW1lID0gJ0ludmFyaWFudCBWaW9sYXRpb24nO1xuICAgICAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGVycm9yJDEgPSB0eXBlU3BlY3NbdHlwZVNwZWNOYW1lXSh2YWx1ZXMsIHR5cGVTcGVjTmFtZSwgY29tcG9uZW50TmFtZSwgbG9jYXRpb24sIG51bGwsICdTRUNSRVRfRE9fTk9UX1BBU1NfVEhJU19PUl9ZT1VfV0lMTF9CRV9GSVJFRCcpO1xuICAgICAgICB9IGNhdGNoIChleCkge1xuICAgICAgICAgIGVycm9yJDEgPSBleDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChlcnJvciQxICYmICEoZXJyb3IkMSBpbnN0YW5jZW9mIEVycm9yKSkge1xuICAgICAgICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50KGVsZW1lbnQpO1xuXG4gICAgICAgICAgZXJyb3IoJyVzOiB0eXBlIHNwZWNpZmljYXRpb24gb2YgJXMnICsgJyBgJXNgIGlzIGludmFsaWQ7IHRoZSB0eXBlIGNoZWNrZXIgJyArICdmdW5jdGlvbiBtdXN0IHJldHVybiBgbnVsbGAgb3IgYW4gYEVycm9yYCBidXQgcmV0dXJuZWQgYSAlcy4gJyArICdZb3UgbWF5IGhhdmUgZm9yZ290dGVuIHRvIHBhc3MgYW4gYXJndW1lbnQgdG8gdGhlIHR5cGUgY2hlY2tlciAnICsgJ2NyZWF0b3IgKGFycmF5T2YsIGluc3RhbmNlT2YsIG9iamVjdE9mLCBvbmVPZiwgb25lT2ZUeXBlLCBhbmQgJyArICdzaGFwZSBhbGwgcmVxdWlyZSBhbiBhcmd1bWVudCkuJywgY29tcG9uZW50TmFtZSB8fCAnUmVhY3QgY2xhc3MnLCBsb2NhdGlvbiwgdHlwZVNwZWNOYW1lLCB0eXBlb2YgZXJyb3IkMSk7XG5cbiAgICAgICAgICBzZXRDdXJyZW50bHlWYWxpZGF0aW5nRWxlbWVudChudWxsKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChlcnJvciQxIGluc3RhbmNlb2YgRXJyb3IgJiYgIShlcnJvciQxLm1lc3NhZ2UgaW4gbG9nZ2VkVHlwZUZhaWx1cmVzKSkge1xuICAgICAgICAgIC8vIE9ubHkgbW9uaXRvciB0aGlzIGZhaWx1cmUgb25jZSBiZWNhdXNlIHRoZXJlIHRlbmRzIHRvIGJlIGEgbG90IG9mIHRoZVxuICAgICAgICAgIC8vIHNhbWUgZXJyb3IuXG4gICAgICAgICAgbG9nZ2VkVHlwZUZhaWx1cmVzW2Vycm9yJDEubWVzc2FnZV0gPSB0cnVlO1xuICAgICAgICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50KGVsZW1lbnQpO1xuXG4gICAgICAgICAgZXJyb3IoJ0ZhaWxlZCAlcyB0eXBlOiAlcycsIGxvY2F0aW9uLCBlcnJvciQxLm1lc3NhZ2UpO1xuXG4gICAgICAgICAgc2V0Q3VycmVudGx5VmFsaWRhdGluZ0VsZW1lbnQobnVsbCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxudmFyIGlzQXJyYXlJbXBsID0gQXJyYXkuaXNBcnJheTsgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXJlZGVjbGFyZVxuXG5mdW5jdGlvbiBpc0FycmF5KGEpIHtcbiAgcmV0dXJuIGlzQXJyYXlJbXBsKGEpO1xufVxuXG4vKlxuICogVGhlIGAnJyArIHZhbHVlYCBwYXR0ZXJuICh1c2VkIGluIGluIHBlcmYtc2Vuc2l0aXZlIGNvZGUpIHRocm93cyBmb3IgU3ltYm9sXG4gKiBhbmQgVGVtcG9yYWwuKiB0eXBlcy4gU2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9mYWNlYm9vay9yZWFjdC9wdWxsLzIyMDY0LlxuICpcbiAqIFRoZSBmdW5jdGlvbnMgaW4gdGhpcyBtb2R1bGUgd2lsbCB0aHJvdyBhbiBlYXNpZXItdG8tdW5kZXJzdGFuZCxcbiAqIGVhc2llci10by1kZWJ1ZyBleGNlcHRpb24gd2l0aCBhIGNsZWFyIGVycm9ycyBtZXNzYWdlIG1lc3NhZ2UgZXhwbGFpbmluZyB0aGVcbiAqIHByb2JsZW0uIChJbnN0ZWFkIG9mIGEgY29uZnVzaW5nIGV4Y2VwdGlvbiB0aHJvd24gaW5zaWRlIHRoZSBpbXBsZW1lbnRhdGlvblxuICogb2YgdGhlIGB2YWx1ZWAgb2JqZWN0KS5cbiAqL1xuLy8gJEZsb3dGaXhNZSBvbmx5IGNhbGxlZCBpbiBERVYsIHNvIHZvaWQgcmV0dXJuIGlzIG5vdCBwb3NzaWJsZS5cbmZ1bmN0aW9uIHR5cGVOYW1lKHZhbHVlKSB7XG4gIHtcbiAgICAvLyB0b1N0cmluZ1RhZyBpcyBuZWVkZWQgZm9yIG5hbWVzcGFjZWQgdHlwZXMgbGlrZSBUZW1wb3JhbC5JbnN0YW50XG4gICAgdmFyIGhhc1RvU3RyaW5nVGFnID0gdHlwZW9mIFN5bWJvbCA9PT0gJ2Z1bmN0aW9uJyAmJiBTeW1ib2wudG9TdHJpbmdUYWc7XG4gICAgdmFyIHR5cGUgPSBoYXNUb1N0cmluZ1RhZyAmJiB2YWx1ZVtTeW1ib2wudG9TdHJpbmdUYWddIHx8IHZhbHVlLmNvbnN0cnVjdG9yLm5hbWUgfHwgJ09iamVjdCc7XG4gICAgcmV0dXJuIHR5cGU7XG4gIH1cbn0gLy8gJEZsb3dGaXhNZSBvbmx5IGNhbGxlZCBpbiBERVYsIHNvIHZvaWQgcmV0dXJuIGlzIG5vdCBwb3NzaWJsZS5cblxuXG5mdW5jdGlvbiB3aWxsQ29lcmNpb25UaHJvdyh2YWx1ZSkge1xuICB7XG4gICAgdHJ5IHtcbiAgICAgIHRlc3RTdHJpbmdDb2VyY2lvbih2YWx1ZSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRlc3RTdHJpbmdDb2VyY2lvbih2YWx1ZSkge1xuICAvLyBJZiB5b3UgZW5kZWQgdXAgaGVyZSBieSBmb2xsb3dpbmcgYW4gZXhjZXB0aW9uIGNhbGwgc3RhY2ssIGhlcmUncyB3aGF0J3NcbiAgLy8gaGFwcGVuZWQ6IHlvdSBzdXBwbGllZCBhbiBvYmplY3Qgb3Igc3ltYm9sIHZhbHVlIHRvIFJlYWN0IChhcyBhIHByb3AsIGtleSxcbiAgLy8gRE9NIGF0dHJpYnV0ZSwgQ1NTIHByb3BlcnR5LCBzdHJpbmcgcmVmLCBldGMuKSBhbmQgd2hlbiBSZWFjdCB0cmllZCB0b1xuICAvLyBjb2VyY2UgaXQgdG8gYSBzdHJpbmcgdXNpbmcgYCcnICsgdmFsdWVgLCBhbiBleGNlcHRpb24gd2FzIHRocm93bi5cbiAgLy9cbiAgLy8gVGhlIG1vc3QgY29tbW9uIHR5cGVzIHRoYXQgd2lsbCBjYXVzZSB0aGlzIGV4Y2VwdGlvbiBhcmUgYFN5bWJvbGAgaW5zdGFuY2VzXG4gIC8vIGFuZCBUZW1wb3JhbCBvYmplY3RzIGxpa2UgYFRlbXBvcmFsLkluc3RhbnRgLiBCdXQgYW55IG9iamVjdCB0aGF0IGhhcyBhXG4gIC8vIGB2YWx1ZU9mYCBvciBgW1N5bWJvbC50b1ByaW1pdGl2ZV1gIG1ldGhvZCB0aGF0IHRocm93cyB3aWxsIGFsc28gY2F1c2UgdGhpc1xuICAvLyBleGNlcHRpb24uIChMaWJyYXJ5IGF1dGhvcnMgZG8gdGhpcyB0byBwcmV2ZW50IHVzZXJzIGZyb20gdXNpbmcgYnVpbHQtaW5cbiAgLy8gbnVtZXJpYyBvcGVyYXRvcnMgbGlrZSBgK2Agb3IgY29tcGFyaXNvbiBvcGVyYXRvcnMgbGlrZSBgPj1gIGJlY2F1c2UgY3VzdG9tXG4gIC8vIG1ldGhvZHMgYXJlIG5lZWRlZCB0byBwZXJmb3JtIGFjY3VyYXRlIGFyaXRobWV0aWMgb3IgY29tcGFyaXNvbi4pXG4gIC8vXG4gIC8vIFRvIGZpeCB0aGUgcHJvYmxlbSwgY29lcmNlIHRoaXMgb2JqZWN0IG9yIHN5bWJvbCB2YWx1ZSB0byBhIHN0cmluZyBiZWZvcmVcbiAgLy8gcGFzc2luZyBpdCB0byBSZWFjdC4gVGhlIG1vc3QgcmVsaWFibGUgd2F5IGlzIHVzdWFsbHkgYFN0cmluZyh2YWx1ZSlgLlxuICAvL1xuICAvLyBUbyBmaW5kIHdoaWNoIHZhbHVlIGlzIHRocm93aW5nLCBjaGVjayB0aGUgYnJvd3NlciBvciBkZWJ1Z2dlciBjb25zb2xlLlxuICAvLyBCZWZvcmUgdGhpcyBleGNlcHRpb24gd2FzIHRocm93biwgdGhlcmUgc2hvdWxkIGJlIGBjb25zb2xlLmVycm9yYCBvdXRwdXRcbiAgLy8gdGhhdCBzaG93cyB0aGUgdHlwZSAoU3ltYm9sLCBUZW1wb3JhbC5QbGFpbkRhdGUsIGV0Yy4pIHRoYXQgY2F1c2VkIHRoZVxuICAvLyBwcm9ibGVtIGFuZCBob3cgdGhhdCB0eXBlIHdhcyB1c2VkOiBrZXksIGF0cnJpYnV0ZSwgaW5wdXQgdmFsdWUgcHJvcCwgZXRjLlxuICAvLyBJbiBtb3N0IGNhc2VzLCB0aGlzIGNvbnNvbGUgb3V0cHV0IGFsc28gc2hvd3MgdGhlIGNvbXBvbmVudCBhbmQgaXRzXG4gIC8vIGFuY2VzdG9yIGNvbXBvbmVudHMgd2hlcmUgdGhlIGV4Y2VwdGlvbiBoYXBwZW5lZC5cbiAgLy9cbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHJlYWN0LWludGVybmFsL3NhZmUtc3RyaW5nLWNvZXJjaW9uXG4gIHJldHVybiAnJyArIHZhbHVlO1xufVxuZnVuY3Rpb24gY2hlY2tLZXlTdHJpbmdDb2VyY2lvbih2YWx1ZSkge1xuICB7XG4gICAgaWYgKHdpbGxDb2VyY2lvblRocm93KHZhbHVlKSkge1xuICAgICAgZXJyb3IoJ1RoZSBwcm92aWRlZCBrZXkgaXMgYW4gdW5zdXBwb3J0ZWQgdHlwZSAlcy4nICsgJyBUaGlzIHZhbHVlIG11c3QgYmUgY29lcmNlZCB0byBhIHN0cmluZyBiZWZvcmUgYmVmb3JlIHVzaW5nIGl0IGhlcmUuJywgdHlwZU5hbWUodmFsdWUpKTtcblxuICAgICAgcmV0dXJuIHRlc3RTdHJpbmdDb2VyY2lvbih2YWx1ZSk7IC8vIHRocm93ICh0byBoZWxwIGNhbGxlcnMgZmluZCB0cm91Ymxlc2hvb3RpbmcgY29tbWVudHMpXG4gICAgfVxuICB9XG59XG5cbnZhciBSZWFjdEN1cnJlbnRPd25lciA9IFJlYWN0U2hhcmVkSW50ZXJuYWxzLlJlYWN0Q3VycmVudE93bmVyO1xudmFyIFJFU0VSVkVEX1BST1BTID0ge1xuICBrZXk6IHRydWUsXG4gIHJlZjogdHJ1ZSxcbiAgX19zZWxmOiB0cnVlLFxuICBfX3NvdXJjZTogdHJ1ZVxufTtcbnZhciBzcGVjaWFsUHJvcEtleVdhcm5pbmdTaG93bjtcbnZhciBzcGVjaWFsUHJvcFJlZldhcm5pbmdTaG93bjtcbnZhciBkaWRXYXJuQWJvdXRTdHJpbmdSZWZzO1xuXG57XG4gIGRpZFdhcm5BYm91dFN0cmluZ1JlZnMgPSB7fTtcbn1cblxuZnVuY3Rpb24gaGFzVmFsaWRSZWYoY29uZmlnKSB7XG4gIHtcbiAgICBpZiAoaGFzT3duUHJvcGVydHkuY2FsbChjb25maWcsICdyZWYnKSkge1xuICAgICAgdmFyIGdldHRlciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoY29uZmlnLCAncmVmJykuZ2V0O1xuXG4gICAgICBpZiAoZ2V0dGVyICYmIGdldHRlci5pc1JlYWN0V2FybmluZykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGNvbmZpZy5yZWYgIT09IHVuZGVmaW5lZDtcbn1cblxuZnVuY3Rpb24gaGFzVmFsaWRLZXkoY29uZmlnKSB7XG4gIHtcbiAgICBpZiAoaGFzT3duUHJvcGVydHkuY2FsbChjb25maWcsICdrZXknKSkge1xuICAgICAgdmFyIGdldHRlciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoY29uZmlnLCAna2V5JykuZ2V0O1xuXG4gICAgICBpZiAoZ2V0dGVyICYmIGdldHRlci5pc1JlYWN0V2FybmluZykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGNvbmZpZy5rZXkgIT09IHVuZGVmaW5lZDtcbn1cblxuZnVuY3Rpb24gd2FybklmU3RyaW5nUmVmQ2Fubm90QmVBdXRvQ29udmVydGVkKGNvbmZpZywgc2VsZikge1xuICB7XG4gICAgaWYgKHR5cGVvZiBjb25maWcucmVmID09PSAnc3RyaW5nJyAmJiBSZWFjdEN1cnJlbnRPd25lci5jdXJyZW50ICYmIHNlbGYgJiYgUmVhY3RDdXJyZW50T3duZXIuY3VycmVudC5zdGF0ZU5vZGUgIT09IHNlbGYpIHtcbiAgICAgIHZhciBjb21wb25lbnROYW1lID0gZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKFJlYWN0Q3VycmVudE93bmVyLmN1cnJlbnQudHlwZSk7XG5cbiAgICAgIGlmICghZGlkV2FybkFib3V0U3RyaW5nUmVmc1tjb21wb25lbnROYW1lXSkge1xuICAgICAgICBlcnJvcignQ29tcG9uZW50IFwiJXNcIiBjb250YWlucyB0aGUgc3RyaW5nIHJlZiBcIiVzXCIuICcgKyAnU3VwcG9ydCBmb3Igc3RyaW5nIHJlZnMgd2lsbCBiZSByZW1vdmVkIGluIGEgZnV0dXJlIG1ham9yIHJlbGVhc2UuICcgKyAnVGhpcyBjYXNlIGNhbm5vdCBiZSBhdXRvbWF0aWNhbGx5IGNvbnZlcnRlZCB0byBhbiBhcnJvdyBmdW5jdGlvbi4gJyArICdXZSBhc2sgeW91IHRvIG1hbnVhbGx5IGZpeCB0aGlzIGNhc2UgYnkgdXNpbmcgdXNlUmVmKCkgb3IgY3JlYXRlUmVmKCkgaW5zdGVhZC4gJyArICdMZWFybiBtb3JlIGFib3V0IHVzaW5nIHJlZnMgc2FmZWx5IGhlcmU6ICcgKyAnaHR0cHM6Ly9yZWFjdGpzLm9yZy9saW5rL3N0cmljdC1tb2RlLXN0cmluZy1yZWYnLCBnZXRDb21wb25lbnROYW1lRnJvbVR5cGUoUmVhY3RDdXJyZW50T3duZXIuY3VycmVudC50eXBlKSwgY29uZmlnLnJlZik7XG5cbiAgICAgICAgZGlkV2FybkFib3V0U3RyaW5nUmVmc1tjb21wb25lbnROYW1lXSA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGRlZmluZUtleVByb3BXYXJuaW5nR2V0dGVyKHByb3BzLCBkaXNwbGF5TmFtZSkge1xuICB7XG4gICAgdmFyIHdhcm5BYm91dEFjY2Vzc2luZ0tleSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgIGlmICghc3BlY2lhbFByb3BLZXlXYXJuaW5nU2hvd24pIHtcbiAgICAgICAgc3BlY2lhbFByb3BLZXlXYXJuaW5nU2hvd24gPSB0cnVlO1xuXG4gICAgICAgIGVycm9yKCclczogYGtleWAgaXMgbm90IGEgcHJvcC4gVHJ5aW5nIHRvIGFjY2VzcyBpdCB3aWxsIHJlc3VsdCAnICsgJ2luIGB1bmRlZmluZWRgIGJlaW5nIHJldHVybmVkLiBJZiB5b3UgbmVlZCB0byBhY2Nlc3MgdGhlIHNhbWUgJyArICd2YWx1ZSB3aXRoaW4gdGhlIGNoaWxkIGNvbXBvbmVudCwgeW91IHNob3VsZCBwYXNzIGl0IGFzIGEgZGlmZmVyZW50ICcgKyAncHJvcC4gKGh0dHBzOi8vcmVhY3Rqcy5vcmcvbGluay9zcGVjaWFsLXByb3BzKScsIGRpc3BsYXlOYW1lKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgd2FybkFib3V0QWNjZXNzaW5nS2V5LmlzUmVhY3RXYXJuaW5nID0gdHJ1ZTtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvcHMsICdrZXknLCB7XG4gICAgICBnZXQ6IHdhcm5BYm91dEFjY2Vzc2luZ0tleSxcbiAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgIH0pO1xuICB9XG59XG5cbmZ1bmN0aW9uIGRlZmluZVJlZlByb3BXYXJuaW5nR2V0dGVyKHByb3BzLCBkaXNwbGF5TmFtZSkge1xuICB7XG4gICAgdmFyIHdhcm5BYm91dEFjY2Vzc2luZ1JlZiA9IGZ1bmN0aW9uICgpIHtcbiAgICAgIGlmICghc3BlY2lhbFByb3BSZWZXYXJuaW5nU2hvd24pIHtcbiAgICAgICAgc3BlY2lhbFByb3BSZWZXYXJuaW5nU2hvd24gPSB0cnVlO1xuXG4gICAgICAgIGVycm9yKCclczogYHJlZmAgaXMgbm90IGEgcHJvcC4gVHJ5aW5nIHRvIGFjY2VzcyBpdCB3aWxsIHJlc3VsdCAnICsgJ2luIGB1bmRlZmluZWRgIGJlaW5nIHJldHVybmVkLiBJZiB5b3UgbmVlZCB0byBhY2Nlc3MgdGhlIHNhbWUgJyArICd2YWx1ZSB3aXRoaW4gdGhlIGNoaWxkIGNvbXBvbmVudCwgeW91IHNob3VsZCBwYXNzIGl0IGFzIGEgZGlmZmVyZW50ICcgKyAncHJvcC4gKGh0dHBzOi8vcmVhY3Rqcy5vcmcvbGluay9zcGVjaWFsLXByb3BzKScsIGRpc3BsYXlOYW1lKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgd2FybkFib3V0QWNjZXNzaW5nUmVmLmlzUmVhY3RXYXJuaW5nID0gdHJ1ZTtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvcHMsICdyZWYnLCB7XG4gICAgICBnZXQ6IHdhcm5BYm91dEFjY2Vzc2luZ1JlZixcbiAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgIH0pO1xuICB9XG59XG4vKipcbiAqIEZhY3RvcnkgbWV0aG9kIHRvIGNyZWF0ZSBhIG5ldyBSZWFjdCBlbGVtZW50LiBUaGlzIG5vIGxvbmdlciBhZGhlcmVzIHRvXG4gKiB0aGUgY2xhc3MgcGF0dGVybiwgc28gZG8gbm90IHVzZSBuZXcgdG8gY2FsbCBpdC4gQWxzbywgaW5zdGFuY2VvZiBjaGVja1xuICogd2lsbCBub3Qgd29yay4gSW5zdGVhZCB0ZXN0ICQkdHlwZW9mIGZpZWxkIGFnYWluc3QgU3ltYm9sLmZvcigncmVhY3QuZWxlbWVudCcpIHRvIGNoZWNrXG4gKiBpZiBzb21ldGhpbmcgaXMgYSBSZWFjdCBFbGVtZW50LlxuICpcbiAqIEBwYXJhbSB7Kn0gdHlwZVxuICogQHBhcmFtIHsqfSBwcm9wc1xuICogQHBhcmFtIHsqfSBrZXlcbiAqIEBwYXJhbSB7c3RyaW5nfG9iamVjdH0gcmVmXG4gKiBAcGFyYW0geyp9IG93bmVyXG4gKiBAcGFyYW0geyp9IHNlbGYgQSAqdGVtcG9yYXJ5KiBoZWxwZXIgdG8gZGV0ZWN0IHBsYWNlcyB3aGVyZSBgdGhpc2AgaXNcbiAqIGRpZmZlcmVudCBmcm9tIHRoZSBgb3duZXJgIHdoZW4gUmVhY3QuY3JlYXRlRWxlbWVudCBpcyBjYWxsZWQsIHNvIHRoYXQgd2VcbiAqIGNhbiB3YXJuLiBXZSB3YW50IHRvIGdldCByaWQgb2Ygb3duZXIgYW5kIHJlcGxhY2Ugc3RyaW5nIGByZWZgcyB3aXRoIGFycm93XG4gKiBmdW5jdGlvbnMsIGFuZCBhcyBsb25nIGFzIGB0aGlzYCBhbmQgb3duZXIgYXJlIHRoZSBzYW1lLCB0aGVyZSB3aWxsIGJlIG5vXG4gKiBjaGFuZ2UgaW4gYmVoYXZpb3IuXG4gKiBAcGFyYW0geyp9IHNvdXJjZSBBbiBhbm5vdGF0aW9uIG9iamVjdCAoYWRkZWQgYnkgYSB0cmFuc3BpbGVyIG9yIG90aGVyd2lzZSlcbiAqIGluZGljYXRpbmcgZmlsZW5hbWUsIGxpbmUgbnVtYmVyLCBhbmQvb3Igb3RoZXIgaW5mb3JtYXRpb24uXG4gKiBAaW50ZXJuYWxcbiAqL1xuXG5cbnZhciBSZWFjdEVsZW1lbnQgPSBmdW5jdGlvbiAodHlwZSwga2V5LCByZWYsIHNlbGYsIHNvdXJjZSwgb3duZXIsIHByb3BzKSB7XG4gIHZhciBlbGVtZW50ID0ge1xuICAgIC8vIFRoaXMgdGFnIGFsbG93cyB1cyB0byB1bmlxdWVseSBpZGVudGlmeSB0aGlzIGFzIGEgUmVhY3QgRWxlbWVudFxuICAgICQkdHlwZW9mOiBSRUFDVF9FTEVNRU5UX1RZUEUsXG4gICAgLy8gQnVpbHQtaW4gcHJvcGVydGllcyB0aGF0IGJlbG9uZyBvbiB0aGUgZWxlbWVudFxuICAgIHR5cGU6IHR5cGUsXG4gICAga2V5OiBrZXksXG4gICAgcmVmOiByZWYsXG4gICAgcHJvcHM6IHByb3BzLFxuICAgIC8vIFJlY29yZCB0aGUgY29tcG9uZW50IHJlc3BvbnNpYmxlIGZvciBjcmVhdGluZyB0aGlzIGVsZW1lbnQuXG4gICAgX293bmVyOiBvd25lclxuICB9O1xuXG4gIHtcbiAgICAvLyBUaGUgdmFsaWRhdGlvbiBmbGFnIGlzIGN1cnJlbnRseSBtdXRhdGl2ZS4gV2UgcHV0IGl0IG9uXG4gICAgLy8gYW4gZXh0ZXJuYWwgYmFja2luZyBzdG9yZSBzbyB0aGF0IHdlIGNhbiBmcmVlemUgdGhlIHdob2xlIG9iamVjdC5cbiAgICAvLyBUaGlzIGNhbiBiZSByZXBsYWNlZCB3aXRoIGEgV2Vha01hcCBvbmNlIHRoZXkgYXJlIGltcGxlbWVudGVkIGluXG4gICAgLy8gY29tbW9ubHkgdXNlZCBkZXZlbG9wbWVudCBlbnZpcm9ubWVudHMuXG4gICAgZWxlbWVudC5fc3RvcmUgPSB7fTsgLy8gVG8gbWFrZSBjb21wYXJpbmcgUmVhY3RFbGVtZW50cyBlYXNpZXIgZm9yIHRlc3RpbmcgcHVycG9zZXMsIHdlIG1ha2VcbiAgICAvLyB0aGUgdmFsaWRhdGlvbiBmbGFnIG5vbi1lbnVtZXJhYmxlICh3aGVyZSBwb3NzaWJsZSwgd2hpY2ggc2hvdWxkXG4gICAgLy8gaW5jbHVkZSBldmVyeSBlbnZpcm9ubWVudCB3ZSBydW4gdGVzdHMgaW4pLCBzbyB0aGUgdGVzdCBmcmFtZXdvcmtcbiAgICAvLyBpZ25vcmVzIGl0LlxuXG4gICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KGVsZW1lbnQuX3N0b3JlLCAndmFsaWRhdGVkJywge1xuICAgICAgY29uZmlndXJhYmxlOiBmYWxzZSxcbiAgICAgIGVudW1lcmFibGU6IGZhbHNlLFxuICAgICAgd3JpdGFibGU6IHRydWUsXG4gICAgICB2YWx1ZTogZmFsc2VcbiAgICB9KTsgLy8gc2VsZiBhbmQgc291cmNlIGFyZSBERVYgb25seSBwcm9wZXJ0aWVzLlxuXG4gICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KGVsZW1lbnQsICdfc2VsZicsIHtcbiAgICAgIGNvbmZpZ3VyYWJsZTogZmFsc2UsXG4gICAgICBlbnVtZXJhYmxlOiBmYWxzZSxcbiAgICAgIHdyaXRhYmxlOiBmYWxzZSxcbiAgICAgIHZhbHVlOiBzZWxmXG4gICAgfSk7IC8vIFR3byBlbGVtZW50cyBjcmVhdGVkIGluIHR3byBkaWZmZXJlbnQgcGxhY2VzIHNob3VsZCBiZSBjb25zaWRlcmVkXG4gICAgLy8gZXF1YWwgZm9yIHRlc3RpbmcgcHVycG9zZXMgYW5kIHRoZXJlZm9yZSB3ZSBoaWRlIGl0IGZyb20gZW51bWVyYXRpb24uXG5cbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZWxlbWVudCwgJ19zb3VyY2UnLCB7XG4gICAgICBjb25maWd1cmFibGU6IGZhbHNlLFxuICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICB3cml0YWJsZTogZmFsc2UsXG4gICAgICB2YWx1ZTogc291cmNlXG4gICAgfSk7XG5cbiAgICBpZiAoT2JqZWN0LmZyZWV6ZSkge1xuICAgICAgT2JqZWN0LmZyZWV6ZShlbGVtZW50LnByb3BzKTtcbiAgICAgIE9iamVjdC5mcmVlemUoZWxlbWVudCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGVsZW1lbnQ7XG59O1xuLyoqXG4gKiBodHRwczovL2dpdGh1Yi5jb20vcmVhY3Rqcy9yZmNzL3B1bGwvMTA3XG4gKiBAcGFyYW0geyp9IHR5cGVcbiAqIEBwYXJhbSB7b2JqZWN0fSBwcm9wc1xuICogQHBhcmFtIHtzdHJpbmd9IGtleVxuICovXG5cbmZ1bmN0aW9uIGpzeERFVih0eXBlLCBjb25maWcsIG1heWJlS2V5LCBzb3VyY2UsIHNlbGYpIHtcbiAge1xuICAgIHZhciBwcm9wTmFtZTsgLy8gUmVzZXJ2ZWQgbmFtZXMgYXJlIGV4dHJhY3RlZFxuXG4gICAgdmFyIHByb3BzID0ge307XG4gICAgdmFyIGtleSA9IG51bGw7XG4gICAgdmFyIHJlZiA9IG51bGw7IC8vIEN1cnJlbnRseSwga2V5IGNhbiBiZSBzcHJlYWQgaW4gYXMgYSBwcm9wLiBUaGlzIGNhdXNlcyBhIHBvdGVudGlhbFxuICAgIC8vIGlzc3VlIGlmIGtleSBpcyBhbHNvIGV4cGxpY2l0bHkgZGVjbGFyZWQgKGllLiA8ZGl2IHsuLi5wcm9wc30ga2V5PVwiSGlcIiAvPlxuICAgIC8vIG9yIDxkaXYga2V5PVwiSGlcIiB7Li4ucHJvcHN9IC8+ICkuIFdlIHdhbnQgdG8gZGVwcmVjYXRlIGtleSBzcHJlYWQsXG4gICAgLy8gYnV0IGFzIGFuIGludGVybWVkaWFyeSBzdGVwLCB3ZSB3aWxsIHVzZSBqc3hERVYgZm9yIGV2ZXJ5dGhpbmcgZXhjZXB0XG4gICAgLy8gPGRpdiB7Li4ucHJvcHN9IGtleT1cIkhpXCIgLz4sIGJlY2F1c2Ugd2UgYXJlbid0IGN1cnJlbnRseSBhYmxlIHRvIHRlbGwgaWZcbiAgICAvLyBrZXkgaXMgZXhwbGljaXRseSBkZWNsYXJlZCB0byBiZSB1bmRlZmluZWQgb3Igbm90LlxuXG4gICAgaWYgKG1heWJlS2V5ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHtcbiAgICAgICAgY2hlY2tLZXlTdHJpbmdDb2VyY2lvbihtYXliZUtleSk7XG4gICAgICB9XG5cbiAgICAgIGtleSA9ICcnICsgbWF5YmVLZXk7XG4gICAgfVxuXG4gICAgaWYgKGhhc1ZhbGlkS2V5KGNvbmZpZykpIHtcbiAgICAgIHtcbiAgICAgICAgY2hlY2tLZXlTdHJpbmdDb2VyY2lvbihjb25maWcua2V5KTtcbiAgICAgIH1cblxuICAgICAga2V5ID0gJycgKyBjb25maWcua2V5O1xuICAgIH1cblxuICAgIGlmIChoYXNWYWxpZFJlZihjb25maWcpKSB7XG4gICAgICByZWYgPSBjb25maWcucmVmO1xuICAgICAgd2FybklmU3RyaW5nUmVmQ2Fubm90QmVBdXRvQ29udmVydGVkKGNvbmZpZywgc2VsZik7XG4gICAgfSAvLyBSZW1haW5pbmcgcHJvcGVydGllcyBhcmUgYWRkZWQgdG8gYSBuZXcgcHJvcHMgb2JqZWN0XG5cblxuICAgIGZvciAocHJvcE5hbWUgaW4gY29uZmlnKSB7XG4gICAgICBpZiAoaGFzT3duUHJvcGVydHkuY2FsbChjb25maWcsIHByb3BOYW1lKSAmJiAhUkVTRVJWRURfUFJPUFMuaGFzT3duUHJvcGVydHkocHJvcE5hbWUpKSB7XG4gICAgICAgIHByb3BzW3Byb3BOYW1lXSA9IGNvbmZpZ1twcm9wTmFtZV07XG4gICAgICB9XG4gICAgfSAvLyBSZXNvbHZlIGRlZmF1bHQgcHJvcHNcblxuXG4gICAgaWYgKHR5cGUgJiYgdHlwZS5kZWZhdWx0UHJvcHMpIHtcbiAgICAgIHZhciBkZWZhdWx0UHJvcHMgPSB0eXBlLmRlZmF1bHRQcm9wcztcblxuICAgICAgZm9yIChwcm9wTmFtZSBpbiBkZWZhdWx0UHJvcHMpIHtcbiAgICAgICAgaWYgKHByb3BzW3Byb3BOYW1lXSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgcHJvcHNbcHJvcE5hbWVdID0gZGVmYXVsdFByb3BzW3Byb3BOYW1lXTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChrZXkgfHwgcmVmKSB7XG4gICAgICB2YXIgZGlzcGxheU5hbWUgPSB0eXBlb2YgdHlwZSA9PT0gJ2Z1bmN0aW9uJyA/IHR5cGUuZGlzcGxheU5hbWUgfHwgdHlwZS5uYW1lIHx8ICdVbmtub3duJyA6IHR5cGU7XG5cbiAgICAgIGlmIChrZXkpIHtcbiAgICAgICAgZGVmaW5lS2V5UHJvcFdhcm5pbmdHZXR0ZXIocHJvcHMsIGRpc3BsYXlOYW1lKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHJlZikge1xuICAgICAgICBkZWZpbmVSZWZQcm9wV2FybmluZ0dldHRlcihwcm9wcywgZGlzcGxheU5hbWUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBSZWFjdEVsZW1lbnQodHlwZSwga2V5LCByZWYsIHNlbGYsIHNvdXJjZSwgUmVhY3RDdXJyZW50T3duZXIuY3VycmVudCwgcHJvcHMpO1xuICB9XG59XG5cbnZhciBSZWFjdEN1cnJlbnRPd25lciQxID0gUmVhY3RTaGFyZWRJbnRlcm5hbHMuUmVhY3RDdXJyZW50T3duZXI7XG52YXIgUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZSQxID0gUmVhY3RTaGFyZWRJbnRlcm5hbHMuUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZTtcblxuZnVuY3Rpb24gc2V0Q3VycmVudGx5VmFsaWRhdGluZ0VsZW1lbnQkMShlbGVtZW50KSB7XG4gIHtcbiAgICBpZiAoZWxlbWVudCkge1xuICAgICAgdmFyIG93bmVyID0gZWxlbWVudC5fb3duZXI7XG4gICAgICB2YXIgc3RhY2sgPSBkZXNjcmliZVVua25vd25FbGVtZW50VHlwZUZyYW1lSW5ERVYoZWxlbWVudC50eXBlLCBlbGVtZW50Ll9zb3VyY2UsIG93bmVyID8gb3duZXIudHlwZSA6IG51bGwpO1xuICAgICAgUmVhY3REZWJ1Z0N1cnJlbnRGcmFtZSQxLnNldEV4dHJhU3RhY2tGcmFtZShzdGFjayk7XG4gICAgfSBlbHNlIHtcbiAgICAgIFJlYWN0RGVidWdDdXJyZW50RnJhbWUkMS5zZXRFeHRyYVN0YWNrRnJhbWUobnVsbCk7XG4gICAgfVxuICB9XG59XG5cbnZhciBwcm9wVHlwZXNNaXNzcGVsbFdhcm5pbmdTaG93bjtcblxue1xuICBwcm9wVHlwZXNNaXNzcGVsbFdhcm5pbmdTaG93biA9IGZhbHNlO1xufVxuLyoqXG4gKiBWZXJpZmllcyB0aGUgb2JqZWN0IGlzIGEgUmVhY3RFbGVtZW50LlxuICogU2VlIGh0dHBzOi8vcmVhY3Rqcy5vcmcvZG9jcy9yZWFjdC1hcGkuaHRtbCNpc3ZhbGlkZWxlbWVudFxuICogQHBhcmFtIHs/b2JqZWN0fSBvYmplY3RcbiAqIEByZXR1cm4ge2Jvb2xlYW59IFRydWUgaWYgYG9iamVjdGAgaXMgYSBSZWFjdEVsZW1lbnQuXG4gKiBAZmluYWxcbiAqL1xuXG5cbmZ1bmN0aW9uIGlzVmFsaWRFbGVtZW50KG9iamVjdCkge1xuICB7XG4gICAgcmV0dXJuIHR5cGVvZiBvYmplY3QgPT09ICdvYmplY3QnICYmIG9iamVjdCAhPT0gbnVsbCAmJiBvYmplY3QuJCR0eXBlb2YgPT09IFJFQUNUX0VMRU1FTlRfVFlQRTtcbiAgfVxufVxuXG5mdW5jdGlvbiBnZXREZWNsYXJhdGlvbkVycm9yQWRkZW5kdW0oKSB7XG4gIHtcbiAgICBpZiAoUmVhY3RDdXJyZW50T3duZXIkMS5jdXJyZW50KSB7XG4gICAgICB2YXIgbmFtZSA9IGdldENvbXBvbmVudE5hbWVGcm9tVHlwZShSZWFjdEN1cnJlbnRPd25lciQxLmN1cnJlbnQudHlwZSk7XG5cbiAgICAgIGlmIChuYW1lKSB7XG4gICAgICAgIHJldHVybiAnXFxuXFxuQ2hlY2sgdGhlIHJlbmRlciBtZXRob2Qgb2YgYCcgKyBuYW1lICsgJ2AuJztcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gJyc7XG4gIH1cbn1cblxuZnVuY3Rpb24gZ2V0U291cmNlSW5mb0Vycm9yQWRkZW5kdW0oc291cmNlKSB7XG4gIHtcbiAgICBpZiAoc291cmNlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHZhciBmaWxlTmFtZSA9IHNvdXJjZS5maWxlTmFtZS5yZXBsYWNlKC9eLipbXFxcXFxcL10vLCAnJyk7XG4gICAgICB2YXIgbGluZU51bWJlciA9IHNvdXJjZS5saW5lTnVtYmVyO1xuICAgICAgcmV0dXJuICdcXG5cXG5DaGVjayB5b3VyIGNvZGUgYXQgJyArIGZpbGVOYW1lICsgJzonICsgbGluZU51bWJlciArICcuJztcbiAgICB9XG5cbiAgICByZXR1cm4gJyc7XG4gIH1cbn1cbi8qKlxuICogV2FybiBpZiB0aGVyZSdzIG5vIGtleSBleHBsaWNpdGx5IHNldCBvbiBkeW5hbWljIGFycmF5cyBvZiBjaGlsZHJlbiBvclxuICogb2JqZWN0IGtleXMgYXJlIG5vdCB2YWxpZC4gVGhpcyBhbGxvd3MgdXMgdG8ga2VlcCB0cmFjayBvZiBjaGlsZHJlbiBiZXR3ZWVuXG4gKiB1cGRhdGVzLlxuICovXG5cblxudmFyIG93bmVySGFzS2V5VXNlV2FybmluZyA9IHt9O1xuXG5mdW5jdGlvbiBnZXRDdXJyZW50Q29tcG9uZW50RXJyb3JJbmZvKHBhcmVudFR5cGUpIHtcbiAge1xuICAgIHZhciBpbmZvID0gZ2V0RGVjbGFyYXRpb25FcnJvckFkZGVuZHVtKCk7XG5cbiAgICBpZiAoIWluZm8pIHtcbiAgICAgIHZhciBwYXJlbnROYW1lID0gdHlwZW9mIHBhcmVudFR5cGUgPT09ICdzdHJpbmcnID8gcGFyZW50VHlwZSA6IHBhcmVudFR5cGUuZGlzcGxheU5hbWUgfHwgcGFyZW50VHlwZS5uYW1lO1xuXG4gICAgICBpZiAocGFyZW50TmFtZSkge1xuICAgICAgICBpbmZvID0gXCJcXG5cXG5DaGVjayB0aGUgdG9wLWxldmVsIHJlbmRlciBjYWxsIHVzaW5nIDxcIiArIHBhcmVudE5hbWUgKyBcIj4uXCI7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGluZm87XG4gIH1cbn1cbi8qKlxuICogV2FybiBpZiB0aGUgZWxlbWVudCBkb2Vzbid0IGhhdmUgYW4gZXhwbGljaXQga2V5IGFzc2lnbmVkIHRvIGl0LlxuICogVGhpcyBlbGVtZW50IGlzIGluIGFuIGFycmF5LiBUaGUgYXJyYXkgY291bGQgZ3JvdyBhbmQgc2hyaW5rIG9yIGJlXG4gKiByZW9yZGVyZWQuIEFsbCBjaGlsZHJlbiB0aGF0IGhhdmVuJ3QgYWxyZWFkeSBiZWVuIHZhbGlkYXRlZCBhcmUgcmVxdWlyZWQgdG9cbiAqIGhhdmUgYSBcImtleVwiIHByb3BlcnR5IGFzc2lnbmVkIHRvIGl0LiBFcnJvciBzdGF0dXNlcyBhcmUgY2FjaGVkIHNvIGEgd2FybmluZ1xuICogd2lsbCBvbmx5IGJlIHNob3duIG9uY2UuXG4gKlxuICogQGludGVybmFsXG4gKiBAcGFyYW0ge1JlYWN0RWxlbWVudH0gZWxlbWVudCBFbGVtZW50IHRoYXQgcmVxdWlyZXMgYSBrZXkuXG4gKiBAcGFyYW0geyp9IHBhcmVudFR5cGUgZWxlbWVudCdzIHBhcmVudCdzIHR5cGUuXG4gKi9cblxuXG5mdW5jdGlvbiB2YWxpZGF0ZUV4cGxpY2l0S2V5KGVsZW1lbnQsIHBhcmVudFR5cGUpIHtcbiAge1xuICAgIGlmICghZWxlbWVudC5fc3RvcmUgfHwgZWxlbWVudC5fc3RvcmUudmFsaWRhdGVkIHx8IGVsZW1lbnQua2V5ICE9IG51bGwpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBlbGVtZW50Ll9zdG9yZS52YWxpZGF0ZWQgPSB0cnVlO1xuICAgIHZhciBjdXJyZW50Q29tcG9uZW50RXJyb3JJbmZvID0gZ2V0Q3VycmVudENvbXBvbmVudEVycm9ySW5mbyhwYXJlbnRUeXBlKTtcblxuICAgIGlmIChvd25lckhhc0tleVVzZVdhcm5pbmdbY3VycmVudENvbXBvbmVudEVycm9ySW5mb10pIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBvd25lckhhc0tleVVzZVdhcm5pbmdbY3VycmVudENvbXBvbmVudEVycm9ySW5mb10gPSB0cnVlOyAvLyBVc3VhbGx5IHRoZSBjdXJyZW50IG93bmVyIGlzIHRoZSBvZmZlbmRlciwgYnV0IGlmIGl0IGFjY2VwdHMgY2hpbGRyZW4gYXMgYVxuICAgIC8vIHByb3BlcnR5LCBpdCBtYXkgYmUgdGhlIGNyZWF0b3Igb2YgdGhlIGNoaWxkIHRoYXQncyByZXNwb25zaWJsZSBmb3JcbiAgICAvLyBhc3NpZ25pbmcgaXQgYSBrZXkuXG5cbiAgICB2YXIgY2hpbGRPd25lciA9ICcnO1xuXG4gICAgaWYgKGVsZW1lbnQgJiYgZWxlbWVudC5fb3duZXIgJiYgZWxlbWVudC5fb3duZXIgIT09IFJlYWN0Q3VycmVudE93bmVyJDEuY3VycmVudCkge1xuICAgICAgLy8gR2l2ZSB0aGUgY29tcG9uZW50IHRoYXQgb3JpZ2luYWxseSBjcmVhdGVkIHRoaXMgY2hpbGQuXG4gICAgICBjaGlsZE93bmVyID0gXCIgSXQgd2FzIHBhc3NlZCBhIGNoaWxkIGZyb20gXCIgKyBnZXRDb21wb25lbnROYW1lRnJvbVR5cGUoZWxlbWVudC5fb3duZXIudHlwZSkgKyBcIi5cIjtcbiAgICB9XG5cbiAgICBzZXRDdXJyZW50bHlWYWxpZGF0aW5nRWxlbWVudCQxKGVsZW1lbnQpO1xuXG4gICAgZXJyb3IoJ0VhY2ggY2hpbGQgaW4gYSBsaXN0IHNob3VsZCBoYXZlIGEgdW5pcXVlIFwia2V5XCIgcHJvcC4nICsgJyVzJXMgU2VlIGh0dHBzOi8vcmVhY3Rqcy5vcmcvbGluay93YXJuaW5nLWtleXMgZm9yIG1vcmUgaW5mb3JtYXRpb24uJywgY3VycmVudENvbXBvbmVudEVycm9ySW5mbywgY2hpbGRPd25lcik7XG5cbiAgICBzZXRDdXJyZW50bHlWYWxpZGF0aW5nRWxlbWVudCQxKG51bGwpO1xuICB9XG59XG4vKipcbiAqIEVuc3VyZSB0aGF0IGV2ZXJ5IGVsZW1lbnQgZWl0aGVyIGlzIHBhc3NlZCBpbiBhIHN0YXRpYyBsb2NhdGlvbiwgaW4gYW5cbiAqIGFycmF5IHdpdGggYW4gZXhwbGljaXQga2V5cyBwcm9wZXJ0eSBkZWZpbmVkLCBvciBpbiBhbiBvYmplY3QgbGl0ZXJhbFxuICogd2l0aCB2YWxpZCBrZXkgcHJvcGVydHkuXG4gKlxuICogQGludGVybmFsXG4gKiBAcGFyYW0ge1JlYWN0Tm9kZX0gbm9kZSBTdGF0aWNhbGx5IHBhc3NlZCBjaGlsZCBvZiBhbnkgdHlwZS5cbiAqIEBwYXJhbSB7Kn0gcGFyZW50VHlwZSBub2RlJ3MgcGFyZW50J3MgdHlwZS5cbiAqL1xuXG5cbmZ1bmN0aW9uIHZhbGlkYXRlQ2hpbGRLZXlzKG5vZGUsIHBhcmVudFR5cGUpIHtcbiAge1xuICAgIGlmICh0eXBlb2Ygbm9kZSAhPT0gJ29iamVjdCcpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoaXNBcnJheShub2RlKSkge1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBub2RlLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHZhciBjaGlsZCA9IG5vZGVbaV07XG5cbiAgICAgICAgaWYgKGlzVmFsaWRFbGVtZW50KGNoaWxkKSkge1xuICAgICAgICAgIHZhbGlkYXRlRXhwbGljaXRLZXkoY2hpbGQsIHBhcmVudFR5cGUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChpc1ZhbGlkRWxlbWVudChub2RlKSkge1xuICAgICAgLy8gVGhpcyBlbGVtZW50IHdhcyBwYXNzZWQgaW4gYSB2YWxpZCBsb2NhdGlvbi5cbiAgICAgIGlmIChub2RlLl9zdG9yZSkge1xuICAgICAgICBub2RlLl9zdG9yZS52YWxpZGF0ZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobm9kZSkge1xuICAgICAgdmFyIGl0ZXJhdG9yRm4gPSBnZXRJdGVyYXRvckZuKG5vZGUpO1xuXG4gICAgICBpZiAodHlwZW9mIGl0ZXJhdG9yRm4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgLy8gRW50cnkgaXRlcmF0b3JzIHVzZWQgdG8gcHJvdmlkZSBpbXBsaWNpdCBrZXlzLFxuICAgICAgICAvLyBidXQgbm93IHdlIHByaW50IGEgc2VwYXJhdGUgd2FybmluZyBmb3IgdGhlbSBsYXRlci5cbiAgICAgICAgaWYgKGl0ZXJhdG9yRm4gIT09IG5vZGUuZW50cmllcykge1xuICAgICAgICAgIHZhciBpdGVyYXRvciA9IGl0ZXJhdG9yRm4uY2FsbChub2RlKTtcbiAgICAgICAgICB2YXIgc3RlcDtcblxuICAgICAgICAgIHdoaWxlICghKHN0ZXAgPSBpdGVyYXRvci5uZXh0KCkpLmRvbmUpIHtcbiAgICAgICAgICAgIGlmIChpc1ZhbGlkRWxlbWVudChzdGVwLnZhbHVlKSkge1xuICAgICAgICAgICAgICB2YWxpZGF0ZUV4cGxpY2l0S2V5KHN0ZXAudmFsdWUsIHBhcmVudFR5cGUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuLyoqXG4gKiBHaXZlbiBhbiBlbGVtZW50LCB2YWxpZGF0ZSB0aGF0IGl0cyBwcm9wcyBmb2xsb3cgdGhlIHByb3BUeXBlcyBkZWZpbml0aW9uLFxuICogcHJvdmlkZWQgYnkgdGhlIHR5cGUuXG4gKlxuICogQHBhcmFtIHtSZWFjdEVsZW1lbnR9IGVsZW1lbnRcbiAqL1xuXG5cbmZ1bmN0aW9uIHZhbGlkYXRlUHJvcFR5cGVzKGVsZW1lbnQpIHtcbiAge1xuICAgIHZhciB0eXBlID0gZWxlbWVudC50eXBlO1xuXG4gICAgaWYgKHR5cGUgPT09IG51bGwgfHwgdHlwZSA9PT0gdW5kZWZpbmVkIHx8IHR5cGVvZiB0eXBlID09PSAnc3RyaW5nJykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHZhciBwcm9wVHlwZXM7XG5cbiAgICBpZiAodHlwZW9mIHR5cGUgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHByb3BUeXBlcyA9IHR5cGUucHJvcFR5cGVzO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIHR5cGUgPT09ICdvYmplY3QnICYmICh0eXBlLiQkdHlwZW9mID09PSBSRUFDVF9GT1JXQVJEX1JFRl9UWVBFIHx8IC8vIE5vdGU6IE1lbW8gb25seSBjaGVja3Mgb3V0ZXIgcHJvcHMgaGVyZS5cbiAgICAvLyBJbm5lciBwcm9wcyBhcmUgY2hlY2tlZCBpbiB0aGUgcmVjb25jaWxlci5cbiAgICB0eXBlLiQkdHlwZW9mID09PSBSRUFDVF9NRU1PX1RZUEUpKSB7XG4gICAgICBwcm9wVHlwZXMgPSB0eXBlLnByb3BUeXBlcztcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChwcm9wVHlwZXMpIHtcbiAgICAgIC8vIEludGVudGlvbmFsbHkgaW5zaWRlIHRvIGF2b2lkIHRyaWdnZXJpbmcgbGF6eSBpbml0aWFsaXplcnM6XG4gICAgICB2YXIgbmFtZSA9IGdldENvbXBvbmVudE5hbWVGcm9tVHlwZSh0eXBlKTtcbiAgICAgIGNoZWNrUHJvcFR5cGVzKHByb3BUeXBlcywgZWxlbWVudC5wcm9wcywgJ3Byb3AnLCBuYW1lLCBlbGVtZW50KTtcbiAgICB9IGVsc2UgaWYgKHR5cGUuUHJvcFR5cGVzICE9PSB1bmRlZmluZWQgJiYgIXByb3BUeXBlc01pc3NwZWxsV2FybmluZ1Nob3duKSB7XG4gICAgICBwcm9wVHlwZXNNaXNzcGVsbFdhcm5pbmdTaG93biA9IHRydWU7IC8vIEludGVudGlvbmFsbHkgaW5zaWRlIHRvIGF2b2lkIHRyaWdnZXJpbmcgbGF6eSBpbml0aWFsaXplcnM6XG5cbiAgICAgIHZhciBfbmFtZSA9IGdldENvbXBvbmVudE5hbWVGcm9tVHlwZSh0eXBlKTtcblxuICAgICAgZXJyb3IoJ0NvbXBvbmVudCAlcyBkZWNsYXJlZCBgUHJvcFR5cGVzYCBpbnN0ZWFkIG9mIGBwcm9wVHlwZXNgLiBEaWQgeW91IG1pc3NwZWxsIHRoZSBwcm9wZXJ0eSBhc3NpZ25tZW50PycsIF9uYW1lIHx8ICdVbmtub3duJyk7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiB0eXBlLmdldERlZmF1bHRQcm9wcyA9PT0gJ2Z1bmN0aW9uJyAmJiAhdHlwZS5nZXREZWZhdWx0UHJvcHMuaXNSZWFjdENsYXNzQXBwcm92ZWQpIHtcbiAgICAgIGVycm9yKCdnZXREZWZhdWx0UHJvcHMgaXMgb25seSB1c2VkIG9uIGNsYXNzaWMgUmVhY3QuY3JlYXRlQ2xhc3MgJyArICdkZWZpbml0aW9ucy4gVXNlIGEgc3RhdGljIHByb3BlcnR5IG5hbWVkIGBkZWZhdWx0UHJvcHNgIGluc3RlYWQuJyk7XG4gICAgfVxuICB9XG59XG4vKipcbiAqIEdpdmVuIGEgZnJhZ21lbnQsIHZhbGlkYXRlIHRoYXQgaXQgY2FuIG9ubHkgYmUgcHJvdmlkZWQgd2l0aCBmcmFnbWVudCBwcm9wc1xuICogQHBhcmFtIHtSZWFjdEVsZW1lbnR9IGZyYWdtZW50XG4gKi9cblxuXG5mdW5jdGlvbiB2YWxpZGF0ZUZyYWdtZW50UHJvcHMoZnJhZ21lbnQpIHtcbiAge1xuICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMoZnJhZ21lbnQucHJvcHMpO1xuXG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBrZXlzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB2YXIga2V5ID0ga2V5c1tpXTtcblxuICAgICAgaWYgKGtleSAhPT0gJ2NoaWxkcmVuJyAmJiBrZXkgIT09ICdrZXknKSB7XG4gICAgICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50JDEoZnJhZ21lbnQpO1xuXG4gICAgICAgIGVycm9yKCdJbnZhbGlkIHByb3AgYCVzYCBzdXBwbGllZCB0byBgUmVhY3QuRnJhZ21lbnRgLiAnICsgJ1JlYWN0LkZyYWdtZW50IGNhbiBvbmx5IGhhdmUgYGtleWAgYW5kIGBjaGlsZHJlbmAgcHJvcHMuJywga2V5KTtcblxuICAgICAgICBzZXRDdXJyZW50bHlWYWxpZGF0aW5nRWxlbWVudCQxKG51bGwpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoZnJhZ21lbnQucmVmICE9PSBudWxsKSB7XG4gICAgICBzZXRDdXJyZW50bHlWYWxpZGF0aW5nRWxlbWVudCQxKGZyYWdtZW50KTtcblxuICAgICAgZXJyb3IoJ0ludmFsaWQgYXR0cmlidXRlIGByZWZgIHN1cHBsaWVkIHRvIGBSZWFjdC5GcmFnbWVudGAuJyk7XG5cbiAgICAgIHNldEN1cnJlbnRseVZhbGlkYXRpbmdFbGVtZW50JDEobnVsbCk7XG4gICAgfVxuICB9XG59XG5cbnZhciBkaWRXYXJuQWJvdXRLZXlTcHJlYWQgPSB7fTtcbmZ1bmN0aW9uIGpzeFdpdGhWYWxpZGF0aW9uKHR5cGUsIHByb3BzLCBrZXksIGlzU3RhdGljQ2hpbGRyZW4sIHNvdXJjZSwgc2VsZikge1xuICB7XG4gICAgdmFyIHZhbGlkVHlwZSA9IGlzVmFsaWRFbGVtZW50VHlwZSh0eXBlKTsgLy8gV2Ugd2FybiBpbiB0aGlzIGNhc2UgYnV0IGRvbid0IHRocm93LiBXZSBleHBlY3QgdGhlIGVsZW1lbnQgY3JlYXRpb24gdG9cbiAgICAvLyBzdWNjZWVkIGFuZCB0aGVyZSB3aWxsIGxpa2VseSBiZSBlcnJvcnMgaW4gcmVuZGVyLlxuXG4gICAgaWYgKCF2YWxpZFR5cGUpIHtcbiAgICAgIHZhciBpbmZvID0gJyc7XG5cbiAgICAgIGlmICh0eXBlID09PSB1bmRlZmluZWQgfHwgdHlwZW9mIHR5cGUgPT09ICdvYmplY3QnICYmIHR5cGUgIT09IG51bGwgJiYgT2JqZWN0LmtleXModHlwZSkubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGluZm8gKz0gJyBZb3UgbGlrZWx5IGZvcmdvdCB0byBleHBvcnQgeW91ciBjb21wb25lbnQgZnJvbSB0aGUgZmlsZSAnICsgXCJpdCdzIGRlZmluZWQgaW4sIG9yIHlvdSBtaWdodCBoYXZlIG1peGVkIHVwIGRlZmF1bHQgYW5kIG5hbWVkIGltcG9ydHMuXCI7XG4gICAgICB9XG5cbiAgICAgIHZhciBzb3VyY2VJbmZvID0gZ2V0U291cmNlSW5mb0Vycm9yQWRkZW5kdW0oc291cmNlKTtcblxuICAgICAgaWYgKHNvdXJjZUluZm8pIHtcbiAgICAgICAgaW5mbyArPSBzb3VyY2VJbmZvO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaW5mbyArPSBnZXREZWNsYXJhdGlvbkVycm9yQWRkZW5kdW0oKTtcbiAgICAgIH1cblxuICAgICAgdmFyIHR5cGVTdHJpbmc7XG5cbiAgICAgIGlmICh0eXBlID09PSBudWxsKSB7XG4gICAgICAgIHR5cGVTdHJpbmcgPSAnbnVsbCc7XG4gICAgICB9IGVsc2UgaWYgKGlzQXJyYXkodHlwZSkpIHtcbiAgICAgICAgdHlwZVN0cmluZyA9ICdhcnJheSc7XG4gICAgICB9IGVsc2UgaWYgKHR5cGUgIT09IHVuZGVmaW5lZCAmJiB0eXBlLiQkdHlwZW9mID09PSBSRUFDVF9FTEVNRU5UX1RZUEUpIHtcbiAgICAgICAgdHlwZVN0cmluZyA9IFwiPFwiICsgKGdldENvbXBvbmVudE5hbWVGcm9tVHlwZSh0eXBlLnR5cGUpIHx8ICdVbmtub3duJykgKyBcIiAvPlwiO1xuICAgICAgICBpbmZvID0gJyBEaWQgeW91IGFjY2lkZW50YWxseSBleHBvcnQgYSBKU1ggbGl0ZXJhbCBpbnN0ZWFkIG9mIGEgY29tcG9uZW50Pyc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0eXBlU3RyaW5nID0gdHlwZW9mIHR5cGU7XG4gICAgICB9XG5cbiAgICAgIGVycm9yKCdSZWFjdC5qc3g6IHR5cGUgaXMgaW52YWxpZCAtLSBleHBlY3RlZCBhIHN0cmluZyAoZm9yICcgKyAnYnVpbHQtaW4gY29tcG9uZW50cykgb3IgYSBjbGFzcy9mdW5jdGlvbiAoZm9yIGNvbXBvc2l0ZSAnICsgJ2NvbXBvbmVudHMpIGJ1dCBnb3Q6ICVzLiVzJywgdHlwZVN0cmluZywgaW5mbyk7XG4gICAgfVxuXG4gICAgdmFyIGVsZW1lbnQgPSBqc3hERVYodHlwZSwgcHJvcHMsIGtleSwgc291cmNlLCBzZWxmKTsgLy8gVGhlIHJlc3VsdCBjYW4gYmUgbnVsbGlzaCBpZiBhIG1vY2sgb3IgYSBjdXN0b20gZnVuY3Rpb24gaXMgdXNlZC5cbiAgICAvLyBUT0RPOiBEcm9wIHRoaXMgd2hlbiB0aGVzZSBhcmUgbm8gbG9uZ2VyIGFsbG93ZWQgYXMgdGhlIHR5cGUgYXJndW1lbnQuXG5cbiAgICBpZiAoZWxlbWVudCA9PSBudWxsKSB7XG4gICAgICByZXR1cm4gZWxlbWVudDtcbiAgICB9IC8vIFNraXAga2V5IHdhcm5pbmcgaWYgdGhlIHR5cGUgaXNuJ3QgdmFsaWQgc2luY2Ugb3VyIGtleSB2YWxpZGF0aW9uIGxvZ2ljXG4gICAgLy8gZG9lc24ndCBleHBlY3QgYSBub24tc3RyaW5nL2Z1bmN0aW9uIHR5cGUgYW5kIGNhbiB0aHJvdyBjb25mdXNpbmcgZXJyb3JzLlxuICAgIC8vIFdlIGRvbid0IHdhbnQgZXhjZXB0aW9uIGJlaGF2aW9yIHRvIGRpZmZlciBiZXR3ZWVuIGRldiBhbmQgcHJvZC5cbiAgICAvLyAoUmVuZGVyaW5nIHdpbGwgdGhyb3cgd2l0aCBhIGhlbHBmdWwgbWVzc2FnZSBhbmQgYXMgc29vbiBhcyB0aGUgdHlwZSBpc1xuICAgIC8vIGZpeGVkLCB0aGUga2V5IHdhcm5pbmdzIHdpbGwgYXBwZWFyLilcblxuXG4gICAgaWYgKHZhbGlkVHlwZSkge1xuICAgICAgdmFyIGNoaWxkcmVuID0gcHJvcHMuY2hpbGRyZW47XG5cbiAgICAgIGlmIChjaGlsZHJlbiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIGlmIChpc1N0YXRpY0NoaWxkcmVuKSB7XG4gICAgICAgICAgaWYgKGlzQXJyYXkoY2hpbGRyZW4pKSB7XG4gICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgIHZhbGlkYXRlQ2hpbGRLZXlzKGNoaWxkcmVuW2ldLCB0eXBlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKE9iamVjdC5mcmVlemUpIHtcbiAgICAgICAgICAgICAgT2JqZWN0LmZyZWV6ZShjaGlsZHJlbik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGVycm9yKCdSZWFjdC5qc3g6IFN0YXRpYyBjaGlsZHJlbiBzaG91bGQgYWx3YXlzIGJlIGFuIGFycmF5LiAnICsgJ1lvdSBhcmUgbGlrZWx5IGV4cGxpY2l0bHkgY2FsbGluZyBSZWFjdC5qc3hzIG9yIFJlYWN0LmpzeERFVi4gJyArICdVc2UgdGhlIEJhYmVsIHRyYW5zZm9ybSBpbnN0ZWFkLicpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2YWxpZGF0ZUNoaWxkS2V5cyhjaGlsZHJlbiwgdHlwZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB7XG4gICAgICBpZiAoaGFzT3duUHJvcGVydHkuY2FsbChwcm9wcywgJ2tleScpKSB7XG4gICAgICAgIHZhciBjb21wb25lbnROYW1lID0gZ2V0Q29tcG9uZW50TmFtZUZyb21UeXBlKHR5cGUpO1xuICAgICAgICB2YXIga2V5cyA9IE9iamVjdC5rZXlzKHByb3BzKS5maWx0ZXIoZnVuY3Rpb24gKGspIHtcbiAgICAgICAgICByZXR1cm4gayAhPT0gJ2tleSc7XG4gICAgICAgIH0pO1xuICAgICAgICB2YXIgYmVmb3JlRXhhbXBsZSA9IGtleXMubGVuZ3RoID4gMCA/ICd7a2V5OiBzb21lS2V5LCAnICsga2V5cy5qb2luKCc6IC4uLiwgJykgKyAnOiAuLi59JyA6ICd7a2V5OiBzb21lS2V5fSc7XG5cbiAgICAgICAgaWYgKCFkaWRXYXJuQWJvdXRLZXlTcHJlYWRbY29tcG9uZW50TmFtZSArIGJlZm9yZUV4YW1wbGVdKSB7XG4gICAgICAgICAgdmFyIGFmdGVyRXhhbXBsZSA9IGtleXMubGVuZ3RoID4gMCA/ICd7JyArIGtleXMuam9pbignOiAuLi4sICcpICsgJzogLi4ufScgOiAne30nO1xuXG4gICAgICAgICAgZXJyb3IoJ0EgcHJvcHMgb2JqZWN0IGNvbnRhaW5pbmcgYSBcImtleVwiIHByb3AgaXMgYmVpbmcgc3ByZWFkIGludG8gSlNYOlxcbicgKyAnICBsZXQgcHJvcHMgPSAlcztcXG4nICsgJyAgPCVzIHsuLi5wcm9wc30gLz5cXG4nICsgJ1JlYWN0IGtleXMgbXVzdCBiZSBwYXNzZWQgZGlyZWN0bHkgdG8gSlNYIHdpdGhvdXQgdXNpbmcgc3ByZWFkOlxcbicgKyAnICBsZXQgcHJvcHMgPSAlcztcXG4nICsgJyAgPCVzIGtleT17c29tZUtleX0gey4uLnByb3BzfSAvPicsIGJlZm9yZUV4YW1wbGUsIGNvbXBvbmVudE5hbWUsIGFmdGVyRXhhbXBsZSwgY29tcG9uZW50TmFtZSk7XG5cbiAgICAgICAgICBkaWRXYXJuQWJvdXRLZXlTcHJlYWRbY29tcG9uZW50TmFtZSArIGJlZm9yZUV4YW1wbGVdID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0eXBlID09PSBSRUFDVF9GUkFHTUVOVF9UWVBFKSB7XG4gICAgICB2YWxpZGF0ZUZyYWdtZW50UHJvcHMoZWxlbWVudCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZhbGlkYXRlUHJvcFR5cGVzKGVsZW1lbnQpO1xuICAgIH1cblxuICAgIHJldHVybiBlbGVtZW50O1xuICB9XG59IC8vIFRoZXNlIHR3byBmdW5jdGlvbnMgZXhpc3QgdG8gc3RpbGwgZ2V0IGNoaWxkIHdhcm5pbmdzIGluIGRldlxuLy8gZXZlbiB3aXRoIHRoZSBwcm9kIHRyYW5zZm9ybS4gVGhpcyBtZWFucyB0aGF0IGpzeERFViBpcyBwdXJlbHlcbi8vIG9wdC1pbiBiZWhhdmlvciBmb3IgYmV0dGVyIG1lc3NhZ2VzIGJ1dCB0aGF0IHdlIHdvbid0IHN0b3Bcbi8vIGdpdmluZyB5b3Ugd2FybmluZ3MgaWYgeW91IHVzZSBwcm9kdWN0aW9uIGFwaXMuXG5cbmZ1bmN0aW9uIGpzeFdpdGhWYWxpZGF0aW9uU3RhdGljKHR5cGUsIHByb3BzLCBrZXkpIHtcbiAge1xuICAgIHJldHVybiBqc3hXaXRoVmFsaWRhdGlvbih0eXBlLCBwcm9wcywga2V5LCB0cnVlKTtcbiAgfVxufVxuZnVuY3Rpb24ganN4V2l0aFZhbGlkYXRpb25EeW5hbWljKHR5cGUsIHByb3BzLCBrZXkpIHtcbiAge1xuICAgIHJldHVybiBqc3hXaXRoVmFsaWRhdGlvbih0eXBlLCBwcm9wcywga2V5LCBmYWxzZSk7XG4gIH1cbn1cblxudmFyIGpzeCA9ICBqc3hXaXRoVmFsaWRhdGlvbkR5bmFtaWMgOyAvLyB3ZSBtYXkgd2FudCB0byBzcGVjaWFsIGNhc2UganN4cyBpbnRlcm5hbGx5IHRvIHRha2UgYWR2YW50YWdlIG9mIHN0YXRpYyBjaGlsZHJlbi5cbi8vIGZvciBub3cgd2UgY2FuIHNoaXAgaWRlbnRpY2FsIHByb2QgZnVuY3Rpb25zXG5cbnZhciBqc3hzID0gIGpzeFdpdGhWYWxpZGF0aW9uU3RhdGljIDtcblxuZXhwb3J0cy5GcmFnbWVudCA9IFJFQUNUX0ZSQUdNRU5UX1RZUEU7XG5leHBvcnRzLmpzeCA9IGpzeDtcbmV4cG9ydHMuanN4cyA9IGpzeHM7XG4gIH0pKCk7XG59XG4iLCIndXNlIHN0cmljdCc7XG5cbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViA9PT0gJ3Byb2R1Y3Rpb24nKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gcmVxdWlyZSgnLi9janMvcmVhY3QtanN4LXJ1bnRpbWUucHJvZHVjdGlvbi5taW4uanMnKTtcbn0gZWxzZSB7XG4gIG1vZHVsZS5leHBvcnRzID0gcmVxdWlyZSgnLi9janMvcmVhY3QtanN4LXJ1bnRpbWUuZGV2ZWxvcG1lbnQuanMnKTtcbn1cbiIsImltcG9ydCB7IGpzeCBhcyBfanN4IH0gZnJvbSBcInJlYWN0L2pzeC1ydW50aW1lXCI7XG4vLyBEbyBub3QgbWFudWFsbHkgdXBkYXRlIHRoaXMgZmlsZSwgY2hhbmdlcyB3aWxsIGJlIGF1dG9nZW5lcmF0ZWQgYnkgb3VyIHNjcmlwdHMgYmFzZWQgb246IHBhY2thZ2VzLWh1YnNwb3QvdWktZXh0ZW5zaW9ucy1yZW1vdGUtcmVuZGVyZXIvc3RhdGljL2pzL3NoYXJlZC91dGlscy9yZW1vdGUtY29tcG9uZW50LXJlZ2lzdHJ5LnRzeFxuaW1wb3J0IHsgY3JlYXRlUmVtb3RlUmVhY3RDb21wb25lbnQgfSBmcm9tICdAcmVtb3RlLXVpL3JlYWN0JztcbmV4cG9ydCBjb25zdCBjcmVhdGVSZW1vdGVDb21wb25lbnRSZWdpc3RyeSA9ICgpID0+IHtcbiAgICBjb25zdCBjb21wb25lbnRNZXRhZGF0YUxvb2t1cCA9IG5ldyBNYXAoKTtcbiAgICBjb25zdCBjb21wb25lbnROYW1lQnlDb21wb25lbnRNYXAgPSBuZXcgTWFwKCk7XG4gICAgY29uc3QgcmVnaXN0ZXJDb21wb25lbnQgPSAoY29tcG9uZW50LCBjb21wb25lbnROYW1lLCBmcmFnbWVudFByb3BzKSA9PiB7XG4gICAgICAgIGNvbXBvbmVudE5hbWVCeUNvbXBvbmVudE1hcC5zZXQoY29tcG9uZW50LCBjb21wb25lbnROYW1lKTtcbiAgICAgICAgY29tcG9uZW50TWV0YWRhdGFMb29rdXAuc2V0KGNvbXBvbmVudE5hbWUsIHtcbiAgICAgICAgICAgIGZyYWdtZW50UHJvcHNTZXQ6IG5ldyBTZXQoZnJhZ21lbnRQcm9wcyksXG4gICAgICAgICAgICBmcmFnbWVudFByb3BzQXJyYXk6IGZyYWdtZW50UHJvcHMsXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gY29tcG9uZW50O1xuICAgIH07XG4gICAgcmV0dXJuIHtcbiAgICAgICAgZ2V0Q29tcG9uZW50TmFtZTogKGNvbXBvbmVudCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgY29tcG9uZW50TmFtZSA9IGNvbXBvbmVudE5hbWVCeUNvbXBvbmVudE1hcC5nZXQoY29tcG9uZW50KTtcbiAgICAgICAgICAgIGlmICghY29tcG9uZW50TmFtZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGNvbXBvbmVudE5hbWU7XG4gICAgICAgIH0sXG4gICAgICAgIGdldENvbXBvbmVudE5hbWVzOiAoKSA9PiBbLi4uY29tcG9uZW50TWV0YWRhdGFMb29rdXAua2V5cygpXSxcbiAgICAgICAgaXNBbGxvd2VkQ29tcG9uZW50TmFtZTogKGNvbXBvbmVudE5hbWUpID0+IHtcbiAgICAgICAgICAgIHJldHVybiBjb21wb25lbnRNZXRhZGF0YUxvb2t1cC5oYXMoY29tcG9uZW50TmFtZSk7XG4gICAgICAgIH0sXG4gICAgICAgIGlzQ29tcG9uZW50RnJhZ21lbnRQcm9wOiAoY29tcG9uZW50TmFtZSwgcHJvcE5hbWUpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGNvbXBvbmVudE1ldGFkYXRhID0gY29tcG9uZW50TWV0YWRhdGFMb29rdXAuZ2V0KGNvbXBvbmVudE5hbWUpO1xuICAgICAgICAgICAgaWYgKCFjb21wb25lbnRNZXRhZGF0YSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBjb21wb25lbnRNZXRhZGF0YS5mcmFnbWVudFByb3BzU2V0Lmhhcyhwcm9wTmFtZSk7XG4gICAgICAgIH0sXG4gICAgICAgIGdldENvbXBvbmVudEZyYWdtZW50UHJvcE5hbWVzOiAoY29tcG9uZW50TmFtZSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgY29tcG9uZW50TWV0YWRhdGEgPSBjb21wb25lbnRNZXRhZGF0YUxvb2t1cC5nZXQoY29tcG9uZW50TmFtZSk7XG4gICAgICAgICAgICBpZiAoIWNvbXBvbmVudE1ldGFkYXRhKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIFtdO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgeyBmcmFnbWVudFByb3BzQXJyYXkgfSA9IGNvbXBvbmVudE1ldGFkYXRhO1xuICAgICAgICAgICAgcmV0dXJuIGZyYWdtZW50UHJvcHNBcnJheTtcbiAgICAgICAgfSxcbiAgICAgICAgY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudDogKGNvbXBvbmVudE5hbWUsIG9wdGlvbnMgPSB7fSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgeyBmcmFnbWVudFByb3BzID0gW10gfSA9IG9wdGlvbnM7XG4gICAgICAgICAgICBjb25zdCByZW1vdGVSZWFjdENvbXBvbmVudCA9IGNyZWF0ZVJlbW90ZVJlYWN0Q29tcG9uZW50KGNvbXBvbmVudE5hbWUsIHtcbiAgICAgICAgICAgICAgICBmcmFnbWVudFByb3BzOiBmcmFnbWVudFByb3BzLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICByZXR1cm4gcmVnaXN0ZXJDb21wb25lbnQocmVtb3RlUmVhY3RDb21wb25lbnQsIGNvbXBvbmVudE5hbWUsIGZyYWdtZW50UHJvcHMpO1xuICAgICAgICB9LFxuICAgICAgICBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZUNvbXBvdW5kUmVhY3RDb21wb25lbnQ6IChjb21wb25lbnROYW1lLCBvcHRpb25zKSA9PiB7XG4gICAgICAgICAgICBjb25zdCB7IGZyYWdtZW50UHJvcHMgPSBbXSB9ID0gb3B0aW9ucztcbiAgICAgICAgICAgIGNvbnN0IFJlbW90ZUNvbXBvbmVudFR5cGUgPSBjcmVhdGVSZW1vdGVSZWFjdENvbXBvbmVudChjb21wb25lbnROYW1lLCB7XG4gICAgICAgICAgICAgICAgZnJhZ21lbnRQcm9wcyxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgLy8gV2UgY2FuIG9ubHkgYXR0YWNoIHByb3BlcnRpZXMgdG8gYSBmdW5jdGlvbiBjb21wb25lbnQgdHlwZSwgc28gd2UgbmVlZCB0byBjaGVjayBpZiB0aGUgcmVtb3RlIGNvbXBvbmVudCB0eXBlIGlzIGEgZnVuY3Rpb24uXG4gICAgICAgICAgICAvLyBJZiB0aGUgcmVtb3RlIGNvbXBvbmVudCB0eXBlIGlzIG5vdCBhIGZ1bmN0aW9uLCB3ZSBuZWVkIHRvIHdyYXAgaXQgaW4gYSBmdW5jdGlvbiBjb21wb25lbnQuXG4gICAgICAgICAgICBjb25zdCBDb21wb3VuZEZ1bmN0aW9uQ29tcG9uZW50VHlwZSA9IHR5cGVvZiBSZW1vdGVDb21wb25lbnRUeXBlID09PSAnZnVuY3Rpb24nXG4gICAgICAgICAgICAgICAgPyBSZW1vdGVDb21wb25lbnRUeXBlXG4gICAgICAgICAgICAgICAgOiAocHJvcHMpID0+IChfanN4KFJlbW90ZUNvbXBvbmVudFR5cGUsIHsgLi4ucHJvcHMgfSkpO1xuICAgICAgICAgICAgLy8gQXR0YWNoIHRoZSBjb21wb3VuZCBjb21wb25lbnQgcHJvcGVydGllcyB0byB0aGUgZnVuY3Rpb24gY29tcG9uZW50IHRoYXQgd2Ugd2lsbCBiZSByZXR1cm5pbmcuXG4gICAgICAgICAgICBPYmplY3QuYXNzaWduKENvbXBvdW5kRnVuY3Rpb25Db21wb25lbnRUeXBlLCBvcHRpb25zLmNvbXBvdW5kQ29tcG9uZW50UHJvcGVydGllcyk7XG4gICAgICAgICAgICAvLyBSZWdpc3RlciB0aGUgY29tcG91bmQgZnVuY3Rpb24gY29tcG9uZW50IHdpdGggdGhlIHJlZ2lzdHJ5IGFuZCByZXR1cm4gaXQuXG4gICAgICAgICAgICByZXR1cm4gcmVnaXN0ZXJDb21wb25lbnQoQ29tcG91bmRGdW5jdGlvbkNvbXBvbmVudFR5cGUsIGNvbXBvbmVudE5hbWUsIGZyYWdtZW50UHJvcHMpO1xuICAgICAgICB9LFxuICAgIH07XG59O1xuIiwiLy8gRG8gbm90IG1hbnVhbGx5IHVwZGF0ZSB0aGlzIGZpbGUsIGNoYW5nZXMgd2lsbCBiZSBhdXRvZ2VuZXJhdGVkIGJ5IG91ciBzY3JpcHRzIGJhc2VkIG9uOiBwYWNrYWdlcy1odWJzcG90L3VpLWV4dGVuc2lvbnMtcmVtb3RlLXJlbmRlcmVyL3N0YXRpYy9qcy9zaGFyZWQvY29tcG9uZW50UmVnaXN0cnkudHNcbmltcG9ydCB7IGNyZWF0ZVJlbW90ZUNvbXBvbmVudFJlZ2lzdHJ5IH0gZnJvbSAnLi91dGlscy9yZW1vdGUtY29tcG9uZW50LXJlZ2lzdHJ5LnN5bmNlZC5qcyc7XG4vKipcbiAqIFJlcHJlc2VudHMgYSByZWdpc3RyeSBvZiBIdWJTcG90LXByb3ZpZGVkIFJlYWN0IGNvbXBvbmVudHMgdGhhdCBzaG91bGQgb25seSBiZSB1c2VkICoqaW50ZXJuYWxseSoqIGJ5IHRoZSBVSSBleHRlbnNpb24gU0RLLlxuICpcbiAqIExpdmVzIGluIGl0cyBvd24gbW9kdWxlIChyYXRoZXIgdGhhbiBpbiBgcmVtb3RlQ29tcG9uZW50cy50c3hgKSBzbyB0aGF0IGJvdGggdGhlIGhhbmQtd3JpdHRlblxuICogYHJlbW90ZUNvbXBvbmVudHMudHN4YCBhbmQgdGhlIGdlbmVyYXRlZCBgX19nZW5lcmF0ZWRfXy9yZW1vdGVDb21wb25lbnRzLmdlbmVyYXRlZC50c3hgIGNhblxuICogZGVwZW5kIG9uIGl0IHdpdGhvdXQgYSBjaXJjdWxhciBpbXBvcnQgYmV0d2VlbiB0aGUgdHdvLlxuICpcbiAqIEBpbnRlcm5hbFxuICovXG5leHBvcnQgY29uc3QgX19odWJTcG90Q29tcG9uZW50UmVnaXN0cnkgPSBjcmVhdGVSZW1vdGVDb21wb25lbnRSZWdpc3RyeSgpO1xuIiwiLy8gRG8gbm90IG1hbnVhbGx5IHVwZGF0ZSB0aGlzIGZpbGUsIGNoYW5nZXMgd2lsbCBiZSBhdXRvZ2VuZXJhdGVkIGJ5IG91ciBzY3JpcHRzIGJhc2VkIG9uOiBwYWNrYWdlcy1odWJzcG90L3VpLWV4dGVuc2lvbnMtcmVtb3RlLXJlbmRlcmVyL3N0YXRpYy9qcy9zaGFyZWQvX19nZW5lcmF0ZWRfXy9yZW1vdGVDb21wb25lbnRzLmdlbmVyYXRlZC50c3hcbi8vIEFVVE8tR0VORVJBVEVEIGJ5IHNjcmlwdHMvY29tcG9uZW50LWNvZGVnZW4vaW5kZXgubXRzIOKAlCBkbyBub3QgZWRpdFxuaW1wb3J0IHsgX19odWJTcG90Q29tcG9uZW50UmVnaXN0cnkgfSBmcm9tICcuLi9jb21wb25lbnRSZWdpc3RyeS5zeW5jZWQuanMnO1xuY29uc3QgeyBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50LCBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZUNvbXBvdW5kUmVhY3RDb21wb25lbnQgfSA9IF9faHViU3BvdENvbXBvbmVudFJlZ2lzdHJ5O1xuLyoqXG4gKiBUaGUgYEFjY29yZGlvbmAgY29tcG9uZW50IHJlbmRlcnMgYW4gZXhwYW5kYWJsZSBhbmQgY29sbGFwc2FibGUgc2VjdGlvbiB0aGF0IGNhbiBjb250YWluIG90aGVyIGNvbXBvbmVudHMuIFRoaXMgY29tcG9uZW50IGNhbiBiZSBoZWxwZnVsIGZvciBzYXZpbmcgc3BhY2UgYW5kIGJyZWFraW5nIHVwIGV4dGVuc2lvbiBjb250ZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvYWNjb3JkaW9uKVxuICovXG5leHBvcnQgY29uc3QgQWNjb3JkaW9uID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQWNjb3JkaW9uJyk7XG4vKipcbiAqIERpc3BsYXlzIGEgY29udGV4dHVhbCBiYW5uZXIgbWVzc2FnZSB3aXRoIGEgc2V2ZXJpdHkgbGV2ZWwuXG4gKlxuICogVXNlIGBBbGVydGAgdG8gc3VyZmFjZSBpbXBvcnRhbnQgZmVlZGJhY2sgaW5saW5lIHdpdGhpbiBhIGNhcmQgb3IgcGFuZWwuXG4gKiBTdXBwb3J0cyBzaXggc2V2ZXJpdHkgbGV2ZWxzOiBgaW5mb2AsIGBzdWNjZXNzYCwgYHdhcm5pbmdgLCBgZXJyb3JgLCBgZGFuZ2VyYCwgYW5kIGB0aXBgLlxuICpcbiAqIFNlZSB0aGUgW0FsZXJ0IGRvY3VtZW50YXRpb25dKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL3JlZmVyZW5jZS91aS1leHRlbnNpb25zL2NvbXBvbmVudHMvQWxlcnQpXG4gKiBmb3IgZnVsbCBwcm9wIGRldGFpbHMgYW5kIGxpdmUgZXhhbXBsZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBBbGVydCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0FsZXJ0Jyk7XG4vKipcbiAqIFRoZSBgQXV0b0dyaWRgIGNvbXBvbmVudCByZW5kZXJzIGEgcmVzcG9uc2l2ZSBncmlkIGxheW91dCB0aGF0IGF1dG9tYXRpY2FsbHkgYWRqdXN0cyB0aGUgbnVtYmVyIG9mIGNvbHVtbnMgYmFzZWQgb24gYXZhaWxhYmxlIHNwYWNlLiBVc2UgdGhpcyBjb21wb25lbnQgdG8gY3JlYXRlIGZsZXhpYmxlIGdyaWQgbGF5b3V0cyBmb3IgY2FyZHMsIHRpbGVzLCBvciBvdGhlciBjb250ZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvYXV0b2dyaWQpXG4gKi9cbmV4cG9ydCBjb25zdCBBdXRvR3JpZCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0F1dG9HcmlkJyk7XG4vKipcbiAqIFRoZSBgQXV0b0dyaWRgIGNvbXBvbmVudCByZW5kZXJzIGEgcmVzcG9uc2l2ZSBncmlkIGxheW91dCB0aGF0IGF1dG9tYXRpY2FsbHkgYWRqdXN0cyB0aGUgbnVtYmVyIG9mIGNvbHVtbnMgYmFzZWQgb24gYXZhaWxhYmxlIHNwYWNlLiBVc2UgdGhpcyBjb21wb25lbnQgdG8gY3JlYXRlIGZsZXhpYmxlIGdyaWQgbGF5b3V0cyBmb3IgY2FyZHMsIHRpbGVzLCBvciBvdGhlciBjb250ZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvYXV0b2dyaWQpXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxBdXRvR3JpZCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0V4cGVyaW1lbnRhbEF1dG9HcmlkJyk7XG4vKipcbiAqIFRoZSBgQmFyQ2hhcnRgIGNvbXBvbmVudCByZW5kZXJzIGEgYmFyIGNoYXJ0IGZvciB2aXN1YWxpemluZyBkYXRhLiBUaGlzIHR5cGUgb2YgY2hhcnQgaXMgYmVzdCBzdWl0ZWQgZm9yIGNvbXBhcmluZyBjYXRlZ29yaWNhbCBkYXRhLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtCYXJDaGFydCBEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvY2hhcnRzL2Jhci1jaGFydClcbiAqIC0gW0NoYXJ0cyBFeGFtcGxlXShodHRwczovL2dpdGh1Yi5jb20vSHViU3BvdC91aS1leHRlbnNpb25zLWV4YW1wbGVzL3RyZWUvbWFpbi9jaGFydHMtZXhhbXBsZSlcbiAqL1xuZXhwb3J0IGNvbnN0IEJhckNoYXJ0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQmFyQ2hhcnQnKTtcbi8qKlxuICogVGhlIGBCb3hgIGNvbXBvbmVudCByZW5kZXJzIGFuIGVtcHR5IGRpdiBjb250YWluZXIgZm9yIGZpbmUgdHVuaW5nIHRoZSBzcGFjaW5nIG9mIGNvbXBvbmVudHMuIENvbW1vbmx5IHVzZWQgd2l0aCB0aGUgYEZsZXhgIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2JveClcbiAqIC0gW0ZsZXggYW5kIEJveCBFeGFtcGxlXShodHRwczovL2dpdGh1Yi5jb20vSHViU3BvdC91aS1leHRlbnNpb25zLWV4YW1wbGVzL3RyZWUvbWFpbi9mbGV4LWFuZC1ib3gpXG4gKi9cbmV4cG9ydCBjb25zdCBCb3ggPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdCb3gnKTtcbi8qKlxuICogVGhlIGBCb3hgIGNvbXBvbmVudCByZW5kZXJzIGFuIGVtcHR5IGRpdiBjb250YWluZXIgZm9yIGZpbmUgdHVuaW5nIHRoZSBzcGFjaW5nIG9mIGNvbXBvbmVudHMuIENvbW1vbmx5IHVzZWQgd2l0aCB0aGUgYEZsZXhgIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2JveClcbiAqIC0gW0ZsZXggYW5kIEJveCBFeGFtcGxlXShodHRwczovL2dpdGh1Yi5jb20vSHViU3BvdC91aS1leHRlbnNpb25zLWV4YW1wbGVzL3RyZWUvbWFpbi9mbGV4LWFuZC1ib3gpXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxCb3ggPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxCb3gnKTtcbi8qKlxuICogVGhlIGBCdXR0b25gIGNvbXBvbmVudCByZW5kZXJzIGEgc2luZ2xlIGJ1dHRvbi4gVXNlIHRoaXMgY29tcG9uZW50IHRvIGVuYWJsZSB1c2VycyB0byBwZXJmb3JtIGFjdGlvbnMsIHN1Y2ggYXMgc3VibWl0dGluZyBhIGZvcm0sIHNlbmRpbmcgZGF0YSB0byBhbiBleHRlcm5hbCBzeXN0ZW0sIG9yIGRlbGV0aW5nIGRhdGEuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9idXR0b24pXG4gKiAtIFtFeGFtcGxlc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2J1dHRvbiN1c2FnZS1leGFtcGxlcylcbiAqIC0gW0Rlc2lnbiBQYXR0ZXJuIEV4YW1wbGVzXShodHRwczovL2dpdGh1Yi5jb20vSHViU3BvdC91aS1leHRlbnNpb25zLWV4YW1wbGVzL3RyZWUvbWFpbi9kZXNpZ24tcGF0dGVybnMjYnV0dG9uKVxuICovXG5leHBvcnQgY29uc3QgQnV0dG9uID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQnV0dG9uJywgeyBmcmFnbWVudFByb3BzOiBbXCJvdmVybGF5XCJdIH0pO1xuLyoqXG4gKiBUaGUgYEJ1dHRvbmAgY29tcG9uZW50IHJlbmRlcnMgYSBzaW5nbGUgYnV0dG9uLiBVc2UgdGhpcyBjb21wb25lbnQgdG8gZW5hYmxlIHVzZXJzIHRvIHBlcmZvcm0gYWN0aW9ucywgc3VjaCBhcyBzdWJtaXR0aW5nIGEgZm9ybSwgc2VuZGluZyBkYXRhIHRvIGFuIGV4dGVybmFsIHN5c3RlbSwgb3IgZGVsZXRpbmcgZGF0YS5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2J1dHRvbilcbiAqIC0gW0V4YW1wbGVzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvYnV0dG9uI3VzYWdlLWV4YW1wbGVzKVxuICogLSBbRGVzaWduIFBhdHRlcm4gRXhhbXBsZXNdKGh0dHBzOi8vZ2l0aHViLmNvbS9IdWJTcG90L3VpLWV4dGVuc2lvbnMtZXhhbXBsZXMvdHJlZS9tYWluL2Rlc2lnbi1wYXR0ZXJucyNidXR0b24pXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxCdXR0b24gPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxCdXR0b24nLCB7IGZyYWdtZW50UHJvcHM6IFtcIm92ZXJsYXlcIl0gfSk7XG4vKipcbiAqIFRoZSBgQnV0dG9uUm93YCBjb21wb25lbnQgcmVuZGVycyBhIHJvdyBvZiBzcGVjaWZpZWQgYEJ1dHRvbmAgY29tcG9uZW50cy4gVXNlIHRoaXMgY29tcG9uZW50IHdoZW4geW91IHdhbnQgdG8gaW5jbHVkZSBtdWx0aXBsZSBidXR0b25zIGluIGEgcm93LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvYnV0dG9uLXJvdylcbiAqL1xuZXhwb3J0IGNvbnN0IEJ1dHRvblJvdyA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0J1dHRvblJvdycpO1xuLyoqXG4gKiBUaGUgYEJ1dHRvblJvd2AgY29tcG9uZW50IHJlbmRlcnMgYSByb3cgb2Ygc3BlY2lmaWVkIGBCdXR0b25gIGNvbXBvbmVudHMuIFVzZSB0aGlzIGNvbXBvbmVudCB3aGVuIHlvdSB3YW50IHRvIGluY2x1ZGUgbXVsdGlwbGUgYnV0dG9ucyBpbiBhIHJvdy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2J1dHRvbi1yb3cpXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxCdXR0b25Sb3cgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxCdXR0b25Sb3cnKTtcbi8qKlxuICogUmVuZGVycyBpdHMgY2hpbGRyZW4gd2l0aCBubyBzdHlsaW5nLiBLZXB0IGZvciBjb21wYXRpYmlsaXR5OyBpdCBoYXMgbm8gdmlzdWFsIGVmZmVjdC5cbiAqL1xuZXhwb3J0IGNvbnN0IENhcmQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdDYXJkJyk7XG4vKipcbiAqIFRoZSBgQ2VudGVyYCBjb21wb25lbnQgY2VudGVycyBpdHMgY29udGVudCBob3Jpem9udGFsbHksIHVwIHRvIGEgbWF4aW11bSBjb250ZW50IHdpZHRoLlxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsQ2VudGVyID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsQ2VudGVyJyk7XG4vKipcbiAqIFRoZSBgQ2hlY2tib3hgIGNvbXBvbmVudCByZW5kZXJzIGEgc2luZ2xlIGNoZWNrYm94IGlucHV0LiBDb21tb25seSB1c2VkIHdpdGhpbiB0aGUgYEZvcm1gIGNvbXBvbmVudC4gSWYgeW91IHdhbnQgdG8gZGlzcGxheSBtdWx0aXBsZSBjaGVja2JveGVzLCB5b3Ugc2hvdWxkIHVzZSBgVG9nZ2xlR3JvdXBgIGluc3RlYWQsIGFzIGl0IGNvbWVzIHdpdGggZXh0cmEgbG9naWMgZm9yIGhhbmRsaW5nIG11bHRpcGxlIGNoZWNrYm94ZXMuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9jaGVja2JveClcbiAqL1xuZXhwb3J0IGNvbnN0IENoZWNrYm94ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQ2hlY2tib3gnKTtcbi8qKlxuICogVGhlIGBDaGVja2JveGAgY29tcG9uZW50IHJlbmRlcnMgYSBzaW5nbGUgY2hlY2tib3ggaW5wdXQuIENvbW1vbmx5IHVzZWQgd2l0aGluIHRoZSBgRm9ybWAgY29tcG9uZW50LiBJZiB5b3Ugd2FudCB0byBkaXNwbGF5IG11bHRpcGxlIGNoZWNrYm94ZXMsIHlvdSBzaG91bGQgdXNlIGBUb2dnbGVHcm91cGAgaW5zdGVhZCwgYXMgaXQgY29tZXMgd2l0aCBleHRyYSBsb2dpYyBmb3IgaGFuZGxpbmcgbXVsdGlwbGUgY2hlY2tib3hlcy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2NoZWNrYm94KVxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsQ2hlY2tib3ggPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxDaGVja2JveCcpO1xuLyoqXG4gKiBUaGUgYEN1cnJlbmN5SW5wdXRgIGNvbXBvbmVudCByZW5kZXJzIGEgY3VycmVuY3kgaW5wdXQgZmllbGQgd2l0aCBwcm9wZXIgZm9ybWF0dGluZyxcbiAqIGN1cnJlbmN5IHN5bWJvbHMsIGFuZCBsb2NhbGUtc3BlY2lmaWMgZGlzcGxheSBwYXR0ZXJucy4gQ29tbW9ubHkgdXNlZCB3aXRoaW4gdGhlIGBGb3JtYCBjb21wb25lbnQuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9jdXJyZW5jeS1pbnB1dClcbiAqL1xuZXhwb3J0IGNvbnN0IEN1cnJlbmN5SW5wdXQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdDdXJyZW5jeUlucHV0Jyk7XG4vKipcbiAqIFRoZSBgQ3VycmVuY3lJbnB1dGAgY29tcG9uZW50IHJlbmRlcnMgYSBjdXJyZW5jeSBpbnB1dCBmaWVsZCB3aXRoIHByb3BlciBmb3JtYXR0aW5nLFxuICogY3VycmVuY3kgc3ltYm9scywgYW5kIGxvY2FsZS1zcGVjaWZpYyBkaXNwbGF5IHBhdHRlcm5zLiBDb21tb25seSB1c2VkIHdpdGhpbiB0aGUgYEZvcm1gIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2N1cnJlbmN5LWlucHV0KVxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsQ3VycmVuY3lJbnB1dCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0V4cGVyaW1lbnRhbEN1cnJlbmN5SW5wdXQnKTtcbi8qKlxuICogVGhlIGBEYXRlSW5wdXRgIGNvbXBvbmVudCByZW5kZXJzIGFuIGlucHV0IGZpZWxkIHdoZXJlIGEgdXNlciBjYW4gc2VsZWN0IGEgZGF0ZS4gQ29tbW9ubHkgdXNlZCB3aXRoaW4gdGhlIGBGb3JtYCBjb21wb25lbnQuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9kYXRlLWlucHV0KVxuICovXG5leHBvcnQgY29uc3QgRGF0ZUlucHV0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRGF0ZUlucHV0Jyk7XG4vKipcbiAqIFRoZSBgRGF0ZUlucHV0YCBjb21wb25lbnQgcmVuZGVycyBhbiBpbnB1dCBmaWVsZCB3aGVyZSBhIHVzZXIgY2FuIHNlbGVjdCBhIGRhdGUuIENvbW1vbmx5IHVzZWQgd2l0aGluIHRoZSBgRm9ybWAgY29tcG9uZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvZGF0ZS1pbnB1dClcbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbERhdGVJbnB1dCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0V4cGVyaW1lbnRhbERhdGVJbnB1dCcpO1xuLyoqXG4gKiBUaGUgYERlc2NyaXB0aW9uTGlzdGAgY29tcG9uZW50IHJlbmRlcnMgcGFpcnMgb2YgbGFiZWxzIGFuZCB2YWx1ZXMuIFVzZSB0aGlzIGNvbXBvbmVudCB0byBkaXNwbGF5IHBhaXJzIG9mIGxhYmVscyBhbmQgdmFsdWVzIGluIGEgd2F5IHRoYXQncyBlYXN5IHRvIHJlYWQgYXQgYSBnbGFuY2UuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9kZXNjcmlwdGlvbi1saXN0KVxuICovXG5leHBvcnQgY29uc3QgRGVzY3JpcHRpb25MaXN0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRGVzY3JpcHRpb25MaXN0Jyk7XG4vKipcbiAqIFRoZSBgRGVzY3JpcHRpb25MaXN0SXRlbWAgY29tcG9uZW50IHJlbmRlcnMgYSBzaW5nbGUgc2V0IG9mIGEgbGFiZWwgYW5kIHZhbHVlLiBVc2UgdGhpcyBjb21wb25lbnQgd2l0aGluIGEgYERlc2NyaXB0aW9uTGlzdGAgY29tcG9uZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvZGVzY3JpcHRpb24tbGlzdClcbiAqL1xuZXhwb3J0IGNvbnN0IERlc2NyaXB0aW9uTGlzdEl0ZW0gPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdEZXNjcmlwdGlvbkxpc3RJdGVtJyk7XG4vKipcbiAqIFRoZSBgRGl2aWRlcmAgY29tcG9uZW50IHJlbmRlcnMgYSBncmV5LCBob3Jpem9udGFsIGxpbmUgZm9yIHNwYWNpbmcgb3V0IGNvbXBvbmVudHMgdmVydGljYWxseSBvciBjcmVhdGluZyBzZWN0aW9ucyBpbiBhbiBleHRlbnNpb24uIFVzZSB0aGlzIGNvbXBvbmVudCB0byBzcGFjZSBvdXQgb3RoZXIgY29tcG9uZW50cyB3aGVuIHRoZSBjb250ZW50IG5lZWRzIG1vcmUgc2VwYXJhdGlvbiB0aGFuIHdoaXRlIHNwYWNlLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvZGl2aWRlcilcbiAqL1xuZXhwb3J0IGNvbnN0IERpdmlkZXIgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdEaXZpZGVyJyk7XG5jb25zdCBEcm9wZG93blN1YkNvbXBvbmVudHMgPSB7XG4gICAgLyoqXG4gICAgICogVGhlIGBEcm9wZG93bi5CdXR0b25JdGVtYCBjb21wb25lbnQgcmVwcmVzZW50cyBhIHNpbmdsZSBvcHRpb24gd2l0aGluIGEgYERyb3Bkb3duYCBtZW51LiBVc2UgdGhpcyBjb21wb25lbnQgYXMgYSBjaGlsZCBvZiB0aGUgYERyb3Bkb3duYCBjb21wb25lbnQuXG4gICAgICpcbiAgICAgKiAqKkxpbmtzOioqXG4gICAgICpcbiAgICAgKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvZHJvcGRvd24pXG4gICAgICovXG4gICAgQnV0dG9uSXRlbTogY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRHJvcGRvd25CdXR0b25JdGVtJywgeyBmcmFnbWVudFByb3BzOiBbXCJvdmVybGF5XCJdIH0pLFxufTtcbi8qKlxuICogVGhlIGBEcm9wZG93bmAgY29tcG9uZW50IHJlbmRlcnMgYSBkcm9wZG93biBtZW51IHRoYXQgY2FuIGFwcGVhciBhcyBhIGJ1dHRvbiBvciBoeXBlcmxpbmsuIFVzZSB0aGlzIGNvbXBvbmVudCB0byBlbmFibGUgdXNlcnMgdG8gc2VsZWN0IGZyb20gbXVsdGlwbGUgb3B0aW9ucyBpbiBhIGNvbXBhY3QgbGlzdC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2Ryb3Bkb3duKVxuICovXG5leHBvcnQgY29uc3QgRHJvcGRvd24gPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZUNvbXBvdW5kUmVhY3RDb21wb25lbnQoJ0Ryb3Bkb3duJywgeyBjb21wb3VuZENvbXBvbmVudFByb3BlcnRpZXM6IERyb3Bkb3duU3ViQ29tcG9uZW50cyB9KTtcbi8qKlxuICogVGhlIGBFbXB0eVN0YXRlYCBjb21wb25lbnQgc2V0cyB0aGUgY29udGVudCB0aGF0IGFwcGVhcnMgd2hlbiB0aGUgZXh0ZW5zaW9uIGlzIGluIGFuIGVtcHR5IHN0YXRlLiBVc2UgdGhpcyBjb21wb25lbnQgd2hlbiB0aGVyZSdzIG5vIGNvbnRlbnQgb3IgZGF0YSB0byBoZWxwIGd1aWRlIHVzZXJzLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvZW1wdHktc3RhdGUpXG4gKi9cbmV4cG9ydCBjb25zdCBFbXB0eVN0YXRlID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRW1wdHlTdGF0ZScpO1xuLyoqXG4gKiBUaGUgYEVycm9yU3RhdGVgIGNvbXBvbmVudCBzZXRzIHRoZSBjb250ZW50IG9mIGFuIGVycm9yaW5nIGV4dGVuc2lvbi4gVXNlIHRoaXMgY29tcG9uZW50IHRvIGd1aWRlIHVzZXJzIHRocm91Z2ggcmVzb2x2aW5nIGVycm9ycyB0aGF0IHlvdXIgZXh0ZW5zaW9uIG1pZ2h0IGVuY291bnRlci5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2Vycm9yLXN0YXRlKVxuICovXG5leHBvcnQgY29uc3QgRXJyb3JTdGF0ZSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0Vycm9yU3RhdGUnKTtcbi8qKlxuICogVGhlIGBFeHBhbmRhYmxlVGV4dGAgY29tcG9uZW50IHJlbmRlcnMgYSB0ZXh0IHRoYXQgY2FuIGJlIGV4cGFuZGVkIG9yIGNvbGxhcHNlZCBiYXNlZCBvbiBhIG1heGltdW0gaGVpZ2h0LlxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsRXhwYW5kYWJsZVRleHQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxFeHBhbmRhYmxlVGV4dCcpO1xuLyoqXG4gKiBUaGUgYEZpbGVJbnB1dGAgY29tcG9uZW50IHJlbmRlcnMgYW4gaW5wdXQgZm9yIHNlbGVjdGluZyBhIGZpbGUuXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxGaWxlSW5wdXQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxGaWxlSW5wdXQnKTtcbi8qKlxuICogVGhlIGBGaWxlVXBsb2FkYCBjb21wb25lbnQgcmVuZGVycyBhIGRyb3Agem9uZSBmb3IgdXBsb2FkaW5nIGZpbGVzLiBVc2UgYGZpbGVMaW1pdGAgYW5kIGBhbGxvd2VkRmlsZUV4dGVuc2lvbnNgIHRvIGxpbWl0IHdoYXQgdXNlcnMgY2FuIHVwbG9hZCwgYW5kIGBhdHRhY2hUb1JlY29yZGAgdG8gYXR0YWNoIGVhY2ggdXBsb2FkZWQgZmlsZSB0byBvbmUgb3IgbW9yZSBDUk0gcmVjb3Jkcy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2ZpbGUtdXBsb2FkKVxuICovXG5leHBvcnQgY29uc3QgRmlsZVVwbG9hZCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0ZpbGVVcGxvYWQnKTtcbi8qKlxuICogVGhlIGBGaWxlVmlld2VyYCBjb21wb25lbnQgZGlzcGxheXMgZmlsZXMgdXBsb2FkZWQgdGhyb3VnaCB5b3VyIGFwcCwgYXMgYXR0YWNobWVudHMgb3IgYXMgYSBsaXN0LiBTZXQgYGF1dG9SZWZyZXNoYCB0byByZWZldGNoIHRoZSBmaWxlcyB3aGVuIGEgYEZpbGVVcGxvYWRgIGluIHRoZSBzYW1lIGV4dGVuc2lvbiBjYXJkIGNvbXBsZXRlcyBhbiB1cGxvYWQuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9maWxlLXZpZXdlcilcbiAqL1xuZXhwb3J0IGNvbnN0IEZpbGVWaWV3ZXIgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdGaWxlVmlld2VyJyk7XG4vKipcbiAqIFRoZSBgRmxleGAgY29tcG9uZW50IHJlbmRlcnMgYSBmbGV4IGNvbnRhaW5lciB0aGF0IGNhbiBjb250YWluIG90aGVyIGNvbXBvbmVudHMsIGFuZCBhcnJhbmdlIHRoZW0gd2l0aCBwcm9wcy4gVXNlIHRoaXMgY29tcG9uZW50IHRvIGNyZWF0ZSBhIGZsZXhpYmxlIGFuZCByZXNwb25zaXZlIGxheW91dC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2ZsZXgpXG4gKiAtIFtGbGV4IGFuZCBCb3ggRXhhbXBsZV0oaHR0cHM6Ly9naXRodWIuY29tL0h1YlNwb3QvdWktZXh0ZW5zaW9ucy1leGFtcGxlcy90cmVlL21haW4vZmxleC1hbmQtYm94KVxuICovXG5leHBvcnQgY29uc3QgRmxleCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0ZsZXgnKTtcbi8qKlxuICogVGhlIGBGbGV4YCBjb21wb25lbnQgcmVuZGVycyBhIGZsZXggY29udGFpbmVyIHRoYXQgY2FuIGNvbnRhaW4gb3RoZXIgY29tcG9uZW50cywgYW5kIGFycmFuZ2UgdGhlbSB3aXRoIHByb3BzLiBVc2UgdGhpcyBjb21wb25lbnQgdG8gY3JlYXRlIGEgZmxleGlibGUgYW5kIHJlc3BvbnNpdmUgbGF5b3V0LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvZmxleClcbiAqIC0gW0ZsZXggYW5kIEJveCBFeGFtcGxlXShodHRwczovL2dpdGh1Yi5jb20vSHViU3BvdC91aS1leHRlbnNpb25zLWV4YW1wbGVzL3RyZWUvbWFpbi9mbGV4LWFuZC1ib3gpXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxGbGV4ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsRmxleCcpO1xuLyoqXG4gKiBUaGUgYEZvcm1gIGNvbXBvbmVudCByZW5kZXJzIGEgZm9ybSB0aGF0IGNhbiBjb250YWluIG90aGVyIHN1YmNvbXBvbmVudHMsIHN1Y2ggYXMgYElucHV0YCwgYFNlbGVjdGAsIGFuZCBgQnV0dG9uYC4gVXNlIHRoaXMgY29tcG9uZW50IHRvIGVuYWJsZSB1c2VycyB0byBzdWJtaXQgZGF0YSB0byBIdWJTcG90IG9yIGFuIGV4dGVybmFsIHN5c3RlbS5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2Zvcm0pXG4gKiAtIFtEZXNpZ24gUGF0dGVybiBFeGFtcGxlc10oaHR0cHM6Ly9naXRodWIuY29tL0h1YlNwb3QvdWktZXh0ZW5zaW9ucy1leGFtcGxlcy90cmVlL21haW4vZGVzaWduLXBhdHRlcm5zI2Zvcm0pXG4gKi9cbmV4cG9ydCBjb25zdCBGb3JtID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRm9ybScpO1xuLyoqXG4gKiBUaGUgYEdyaWRgIGNvbXBvbmVudCBsYXlzIG91dCBgR3JpZEl0ZW1gIGNvbXBvbmVudHMgaW4gY29sdW1ucy5cbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbEdyaWQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxHcmlkJyk7XG4vKipcbiAqIFRoZSBgR3JpZEl0ZW1gIGNvbXBvbmVudCBpcyBhbiBpdGVtIGluIGEgYEdyaWRgIHRoYXQgc3BhbnMgYSBudW1iZXIgb2YgY29sdW1ucy5cbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbEdyaWRJdGVtID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsR3JpZEl0ZW0nKTtcbi8qKlxuICogVGhlIGBIZWFkaW5nYCBjb21wb25lbnQgcmVuZGVycyBsYXJnZSBoZWFkaW5nIHRleHQuIFVzZSB0aGlzIGNvbXBvbmVudCB0byBpbnRyb2R1Y2Ugb3IgZGlmZmVyZW50aWF0ZSBzZWN0aW9ucyBvZiB5b3VyIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2hlYWRpbmcpXG4gKi9cbmV4cG9ydCBjb25zdCBIZWFkaW5nID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnSGVhZGluZycpO1xuLyoqXG4gKiBVc2UgdGhlIGBJY29uYCBjb21wb25lbnQgdG8gcmVuZGVyIGEgdmlzdWFsIGljb24gd2l0aGluIG90aGVyIGNvbXBvbmVudHMuIEl0IGNhbiBnZW5lcmFsbHkgYmUgdXNlZCBpbnNpZGUgbW9zdCBjb21wb25lbnRzLCBleGNsdWRpbmcgb25lcyB0aGF0IGRvbid0IHN1cHBvcnQgY2hpbGQgY29tcG9uZW50cy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2ljb24pXG4gKi9cbmV4cG9ydCBjb25zdCBJY29uID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnSWNvbicpO1xuLyoqXG4gKiBUaGUgYElmcmFtZWAgY29tcG9uZW50IGVtYmVkcyBjb250ZW50IGZyb20gYW4gYWxsb3dlZCBVUkwgaW4gYW4gaW5saW5lIGZyYW1lLlxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsSWZyYW1lID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsSWZyYW1lJyk7XG4vKipcbiAqIFRoZSBgSWxsdXN0cmF0aW9uYCBjb21wb25lbnQgcmVuZGVycyBhbiBpbGx1c3RyYXRpb24uXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0lsbHVzdHJhdGlvbiBEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvaWxsdXN0cmF0aW9uKVxuICovXG5leHBvcnQgY29uc3QgSWxsdXN0cmF0aW9uID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnSWxsdXN0cmF0aW9uJyk7XG4vKipcbiAqIFRoZSBgSW1hZ2VgIGNvbXBvbmVudCByZW5kZXJzIGFuIGltYWdlLiBVc2UgdGhpcyBjb21wb25lbnQgdG8gYWRkIGEgbG9nbyBvciBvdGhlciB2aXN1YWwgYnJhbmQgaWRlbnRpdHkgYXNzZXQsIG9yIHRvIGFjY2VudHVhdGUgb3RoZXIgY29udGVudCBpbiB0aGUgZXh0ZW5zaW9uLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvaW1hZ2UpXG4gKi9cbmV4cG9ydCBjb25zdCBJbWFnZSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0ltYWdlJywgeyBmcmFnbWVudFByb3BzOiBbXCJvdmVybGF5XCJdIH0pO1xuLyoqXG4gKiBUaGUgYElubGluZWAgY29tcG9uZW50IHNwcmVhZHMgYWxpZ25zIGl0cyBjaGlsZHJlbiBob3Jpem9udGFsbHkgKGFsb25nIHRoZSB4LWF4aXMpLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvaW5saW5lKVxuICovXG5leHBvcnQgY29uc3QgSW5saW5lID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnSW5saW5lJyk7XG4vKipcbiAqIFRoZSBgSW5saW5lYCBjb21wb25lbnQgc3ByZWFkcyBhbGlnbnMgaXRzIGNoaWxkcmVuIGhvcml6b250YWxseSAoYWxvbmcgdGhlIHgtYXhpcykuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9pbmxpbmUpXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxJbmxpbmUgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxJbmxpbmUnKTtcbi8qKlxuICogVGhlIGBJbnB1dGAgY29tcG9uZW50IHJlbmRlcnMgYSB0ZXh0IGlucHV0IGZpZWxkIHdoZXJlIGEgdXNlciBjYW4gZW50ZXIgYSBjdXN0b20gdGV4dCB2YWx1ZS4gTGlrZSBvdGhlciBpbnB1dHMsIHRoaXMgY29tcG9uZW50IHNob3VsZCBiZSB1c2VkIHdpdGhpbiBhIGBGb3JtYCB0aGF0IGhhcyBhIHN1Ym1pdCBidXR0b24uXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9pbnB1dClcbiAqL1xuZXhwb3J0IGNvbnN0IElucHV0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnSW5wdXQnKTtcbi8qKlxuICogVGhlIGBJbnB1dGAgY29tcG9uZW50IHJlbmRlcnMgYSB0ZXh0IGlucHV0IGZpZWxkIHdoZXJlIGEgdXNlciBjYW4gZW50ZXIgYSBjdXN0b20gdGV4dCB2YWx1ZS4gTGlrZSBvdGhlciBpbnB1dHMsIHRoaXMgY29tcG9uZW50IHNob3VsZCBiZSB1c2VkIHdpdGhpbiBhIGBGb3JtYCB0aGF0IGhhcyBhIHN1Ym1pdCBidXR0b24uXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9pbnB1dClcbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbElucHV0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsSW5wdXQnKTtcbi8qKlxuICogVGhlIGBMaW5lQ2hhcnRgIGNvbXBvbmVudCByZW5kZXJzIGEgbGluZSBjaGFydCBmb3IgdmlzdWFsaXppbmcgZGF0YS4gVGhpcyB0eXBlIG9mIGNoYXJ0IGlzIGJlc3Qgc3VpdGVkIGZvciB0aW1lIHNlcmllcyBwbG90cyBvciB0cmVuZCBkYXRhLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtMaW5lQ2hhcnQgRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2NoYXJ0cy9saW5lLWNoYXJ0KVxuICogLSBbQ2hhcnRzIEV4YW1wbGVdKGh0dHBzOi8vZ2l0aHViLmNvbS9IdWJTcG90L3VpLWV4dGVuc2lvbnMtZXhhbXBsZXMvdHJlZS9tYWluL2NoYXJ0cy1leGFtcGxlKVxuICovXG5leHBvcnQgY29uc3QgTGluZUNoYXJ0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnTGluZUNoYXJ0Jyk7XG4vKipcbiAqIFRoZSBgTGlua2AgY29tcG9uZW50IHJlbmRlcnMgYSBjbGlja2FibGUgaHlwZXJsaW5rLiBVc2UgbGlua3MgdG8gZGlyZWN0IHVzZXJzIHRvIGFuIGV4dGVybmFsIHdlYiBwYWdlIG9yIGFub3RoZXIgcGFydCBvZiB0aGUgSHViU3BvdCBhcHAuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9saW5rKVxuICovXG5leHBvcnQgY29uc3QgTGluayA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0xpbmsnLCB7IGZyYWdtZW50UHJvcHM6IFtcIm92ZXJsYXlcIl0gfSk7XG4vKipcbiAqIFRoZSBgTGlzdGAgY29tcG9uZW50IHJlbmRlcnMgYSBsaXN0IG9mIGl0ZW1zLiBVc2UgdGhpcyBjb21wb25lbnQgdG8gZGlzcGxheSBhIGxpc3Qgb2YgaXRlbXMsIHN1Y2ggYXMgYSBsaXN0IG9mIGNvbnRhY3RzLCB0YXNrcywgb3Igb3RoZXIgZGF0YS4gQSBsaXN0IGNhbiBiZSBzdHlsZWQgYXMgYSBidWxsZXRlZCBsaXN0IG9yIGEgbnVtYmVyZWQgbGlzdC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2xpc3QpXG4gKi9cbmV4cG9ydCBjb25zdCBMaXN0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnTGlzdCcpO1xuLyoqXG4gKiBUaGUgYExvYWRpbmdCdXR0b25gIGNvbXBvbmVudCByZW5kZXJzIGEgYnV0dG9uIHdpdGggbG9hZGluZyBzdGF0ZSBvcHRpb25zLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvbG9hZGluZy1idXR0b24pXG4gKi9cbmV4cG9ydCBjb25zdCBMb2FkaW5nQnV0dG9uID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnTG9hZGluZ0J1dHRvbicsIHsgZnJhZ21lbnRQcm9wczogW1wib3ZlcmxheVwiXSB9KTtcbi8qKlxuICogVGhlIGBMb2FkaW5nQnV0dG9uYCBjb21wb25lbnQgcmVuZGVycyBhIGJ1dHRvbiB3aXRoIGxvYWRpbmcgc3RhdGUgb3B0aW9ucy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL2xvYWRpbmctYnV0dG9uKVxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsTG9hZGluZ0J1dHRvbiA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0V4cGVyaW1lbnRhbExvYWRpbmdCdXR0b24nLCB7IGZyYWdtZW50UHJvcHM6IFtcIm92ZXJsYXlcIl0gfSk7XG4vKipcbiAqIFRoZSBgTG9hZGluZ1NwaW5uZXJgIGNvbXBvbmVudCByZW5kZXJzIGEgdmlzdWFsIGluZGljYXRvciBmb3Igd2hlbiBhbiBleHRlbnNpb24gaXMgbG9hZGluZyBvciBwcm9jZXNzaW5nIGRhdGEuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9sb2FkaW5nLXNwaW5uZXIpXG4gKi9cbmV4cG9ydCBjb25zdCBMb2FkaW5nU3Bpbm5lciA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0xvYWRpbmdTcGlubmVyJyk7XG4vKipcbiAqIFRoZSBgTWVkaWFPYmplY3RgIGNvbXBvbmVudCBsYXlzIG91dCBjb250ZW50IG5leHQgdG8gYW4gaXRlbSBvbiBpdHMgbGVmdCBvciByaWdodCwgc3VjaCBhcyB0ZXh0IGJlc2lkZSBhbiBpbWFnZS5cbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbE1lZGlhT2JqZWN0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsTWVkaWFPYmplY3QnLCB7IGZyYWdtZW50UHJvcHM6IFtcIml0ZW1SaWdodFwiLCBcIml0ZW1MZWZ0XCJdIH0pO1xuLyoqXG4gKiBUaGUgTW9kYWwgY29tcG9uZW50IHJlbmRlcnMgYSBwb3AtdXAgb3ZlcmxheSB0aGF0IGNhbiBjb250YWluIG90aGVyIGNvbXBvbmVudHMuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9tb2RhbClcbiAqIC0gW092ZXJsYXkgRXhhbXBsZV0oaHR0cHM6Ly9naXRodWIuY29tL0h1YlNwb3QvdWktZXh0ZW5zaW9ucy1leGFtcGxlcy90cmVlL21haW4vb3ZlcmxheS1leGFtcGxlKVxuICogLSBbRGVzaWduIFBhdHRlcm4gRXhhbXBsZXNdKGh0dHBzOi8vZ2l0aHViLmNvbS9IdWJTcG90L3VpLWV4dGVuc2lvbnMtZXhhbXBsZXMvdHJlZS9tYWluL2Rlc2lnbi1wYXR0ZXJucyNtb2RhbClcbiAqL1xuZXhwb3J0IGNvbnN0IE1vZGFsID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnTW9kYWwnKTtcbi8qKlxuICogVGhlIGBNb2RhbEJvZHlgIGNvbXBvbmVudCBjb250YWlucyB0aGUgbWFpbiBjb250ZW50IG9mIHRoZSBtb2RhbC4gT25lIGBNb2RhbEJvZHlgIGlzIHJlcXVpcmVkIHBlciBgTW9kYWxgLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvbW9kYWwpXG4gKiAtIFtPdmVybGF5IEV4YW1wbGVdKGh0dHBzOi8vZ2l0aHViLmNvbS9IdWJTcG90L3VpLWV4dGVuc2lvbnMtZXhhbXBsZXMvdHJlZS9tYWluL292ZXJsYXktZXhhbXBsZSlcbiAqL1xuZXhwb3J0IGNvbnN0IE1vZGFsQm9keSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ01vZGFsQm9keScpO1xuLyoqXG4gKiBUaGUgYE1vZGFsRm9vdGVyYCBjb21wb25lbnQgaXMgYW4gb3B0aW9uYWwgY29tcG9uZW50IHRvIGZvcm1hdCB0aGUgZm9vdGVyIHNlY3Rpb24gb2YgdGhlIG1vZGFsLiBVc2Ugb25lIGBNb2RhbEZvb3RlcmAgcGVyIGBNb2RhbGAuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9tb2RhbClcbiAqIC0gW092ZXJsYXkgRXhhbXBsZV0oaHR0cHM6Ly9naXRodWIuY29tL0h1YlNwb3QvdWktZXh0ZW5zaW9ucy1leGFtcGxlcy90cmVlL21haW4vb3ZlcmxheS1leGFtcGxlKVxuICovXG5leHBvcnQgY29uc3QgTW9kYWxGb290ZXIgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdNb2RhbEZvb3RlcicpO1xuLyoqXG4gKiBUaGUgTXVsdGlTZWxlY3QgY29tcG9uZW50IHJlbmRlcnMgYSBkcm9wZG93biBtZW51IHNlbGVjdCBmaWVsZCB3aGVyZSBhIHVzZXIgY2FuIHNlbGVjdCBtdWx0aXBsZSB2YWx1ZXMuIENvbW1vbmx5IHVzZWQgd2l0aGluIHRoZSBgRm9ybWAgY29tcG9uZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvbXVsdGktc2VsZWN0KVxuICovXG5leHBvcnQgY29uc3QgTXVsdGlTZWxlY3QgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdNdWx0aVNlbGVjdCcpO1xuLyoqXG4gKiBUaGUgTXVsdGlTZWxlY3QgY29tcG9uZW50IHJlbmRlcnMgYSBkcm9wZG93biBtZW51IHNlbGVjdCBmaWVsZCB3aGVyZSBhIHVzZXIgY2FuIHNlbGVjdCBtdWx0aXBsZSB2YWx1ZXMuIENvbW1vbmx5IHVzZWQgd2l0aGluIHRoZSBgRm9ybWAgY29tcG9uZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvbXVsdGktc2VsZWN0KVxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsTXVsdGlTZWxlY3QgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxNdWx0aVNlbGVjdCcpO1xuLyoqXG4gKiBUaGUgYE51bWJlcklucHV0YCBjb21wb25lbnQgcmVuZGVycyBhIG51bWJlciBpbnB1dCBmaWVsZC4gTGlrZSBvdGhlciBpbnB1dHMsIHRoaXMgY29tcG9uZW50IHNob3VsZCBiZSB1c2VkIHdpdGhpbiBhIGBGb3JtYCB0aGF0IGhhcyBhIHN1Ym1pdCBidXR0b24uXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9udW1iZXItaW5wdXQpXG4gKi9cbmV4cG9ydCBjb25zdCBOdW1iZXJJbnB1dCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ051bWJlcklucHV0Jyk7XG4vKipcbiAqIFRoZSBgTnVtYmVySW5wdXRgIGNvbXBvbmVudCByZW5kZXJzIGEgbnVtYmVyIGlucHV0IGZpZWxkLiBMaWtlIG90aGVyIGlucHV0cywgdGhpcyBjb21wb25lbnQgc2hvdWxkIGJlIHVzZWQgd2l0aGluIGEgYEZvcm1gIHRoYXQgaGFzIGEgc3VibWl0IGJ1dHRvbi5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL251bWJlci1pbnB1dClcbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbE51bWJlcklucHV0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsTnVtYmVySW5wdXQnKTtcbmNvbnN0IFBhZ2VCcmVhZGNydW1ic1N1YkNvbXBvbmVudHMgPSB7XG4gICAgLyoqXG4gICAgICogVGhlIGBQYWdlQnJlYWRjcnVtYnMuQ3VycmVudGAgY29tcG9uZW50IHJlbmRlcnMgdGhlIGJyZWFkY3J1bWIgZm9yIHRoZSBjdXJyZW50IHBhZ2UuIFVzZSBpdCBhcyB0aGUgbGFzdCBjaGlsZCBvZiBgUGFnZUJyZWFkY3J1bWJzYC5cbiAgICAgKlxuICAgICAqICoqTGlua3M6KipcbiAgICAgKlxuICAgICAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvYXBwLXBhZ2UtY29tcG9uZW50cy9wYWdlLWJyZWFkY3J1bWJzKVxuICAgICAqL1xuICAgIEN1cnJlbnQ6IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1BhZ2VCcmVhZGNydW1ic0N1cnJlbnQnKSxcbiAgICAvKipcbiAgICAgKiBUaGUgYFBhZ2VCcmVhZGNydW1icy5QYWdlTGlua2AgY29tcG9uZW50IHJlbmRlcnMgYSBicmVhZGNydW1iIHRoYXQgbmF2aWdhdGVzIHRvIGFub3RoZXIgcGFnZSBpbiB5b3VyIGFwcC4gVXNlIGl0IGFzIGEgY2hpbGQgb2YgYFBhZ2VCcmVhZGNydW1ic2AuXG4gICAgICpcbiAgICAgKiAqKkxpbmtzOioqXG4gICAgICpcbiAgICAgKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL2FwcC1wYWdlLWNvbXBvbmVudHMvcGFnZS1icmVhZGNydW1icylcbiAgICAgKi9cbiAgICBQYWdlTGluazogY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnUGFnZUJyZWFkY3J1bWJzUGFnZUxpbmsnKSxcbn07XG4vKipcbiAqIFRoZSBgUGFnZUJyZWFkY3J1bWJzYCBjb21wb25lbnQgcmVuZGVycyBhIGxpc3Qgb2YgbGlua3MgdG8gc2hvdyB0aGUgdXNlcidzIGN1cnJlbnQgbG9jYXRpb24gd2l0aGluIHRoZSBhcHAgYW5kIGFsbG93IHRoZW0gdG8gbmF2aWdhdGUgYmFjayB0byBwcmV2aW91cyBwYWdlcy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9hcHAtcGFnZS1jb21wb25lbnRzL3BhZ2UtYnJlYWRjcnVtYnMpXG4gKi9cbmV4cG9ydCBjb25zdCBQYWdlQnJlYWRjcnVtYnMgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZUNvbXBvdW5kUmVhY3RDb21wb25lbnQoJ1BhZ2VCcmVhZGNydW1icycsIHsgY29tcG91bmRDb21wb25lbnRQcm9wZXJ0aWVzOiBQYWdlQnJlYWRjcnVtYnNTdWJDb21wb25lbnRzIH0pO1xuY29uc3QgUGFnZUhlYWRlclN1YkNvbXBvbmVudHMgPSB7XG4gICAgLyoqXG4gICAgICogVGhlIGBQYWdlSGVhZGVyLkxpbmtgIGNvbXBvbmVudCByZW5kZXJzIGEgcGFnZSBoZWFkZXIgYWN0aW9uIHRoYXQgb3BlbnMgYSBVUkwgb3IgcnVucyBhIGNsaWNrIGhhbmRsZXIuIFVzZSBpdCBpbnNpZGUgYFBhZ2VIZWFkZXIuUHJpbWFyeUFjdGlvbmAgb3IgYFBhZ2VIZWFkZXIuU2Vjb25kYXJ5QWN0aW9uc2AuXG4gICAgICpcbiAgICAgKiAqKkxpbmtzOioqXG4gICAgICpcbiAgICAgKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaWJpbGl0eS91aS1jb21wb25lbnRzL2FwcC1wYWdlLWNvbXBvbmVudHMvcGFnZS1oZWFkZXIjcGFnZWhlYWRlci1saW5rKVxuICAgICAqL1xuICAgIExpbms6IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1BhZ2VIZWFkZXJMaW5rJyksXG4gICAgLyoqXG4gICAgICogVGhlIGBQYWdlSGVhZGVyLlBhZ2VMaW5rYCBjb21wb25lbnQgcmVuZGVycyBhIHBhZ2UgaGVhZGVyIGFjdGlvbiB0aGF0IG5hdmlnYXRlcyB0byBhbm90aGVyIHBhZ2UgaW4geW91ciBhcHAuIFVzZSBpdCBpbnNpZGUgYFBhZ2VIZWFkZXIuUHJpbWFyeUFjdGlvbmAgb3IgYFBhZ2VIZWFkZXIuU2Vjb25kYXJ5QWN0aW9uc2AuXG4gICAgICpcbiAgICAgKiAqKkxpbmtzOioqXG4gICAgICpcbiAgICAgKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaWJpbGl0eS91aS1jb21wb25lbnRzL2FwcC1wYWdlLWNvbXBvbmVudHMvcGFnZS1oZWFkZXIjcGFnZWhlYWRlci1wYWdlbGluaylcbiAgICAgKi9cbiAgICBQYWdlTGluazogY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnUGFnZUhlYWRlclBhZ2VMaW5rJyksXG4gICAgLyoqXG4gICAgICogVGhlIGBQYWdlSGVhZGVyLlByaW1hcnlBY3Rpb25gIGNvbXBvbmVudCByZW5kZXJzIHRoZSBtYWluIGFjdGlvbiBidXR0b24gaW4gdGhlIHBhZ2UgaGVhZGVyLiBVc2UgaXQgYXMgYSBjaGlsZCBvZiBgUGFnZUhlYWRlcmAsIHdpdGggYSBzaW5nbGUgYFBhZ2VIZWFkZXIuUGFnZUxpbmtgIG9yIGBQYWdlSGVhZGVyLkxpbmtgIGFzIGl0cyBjaGlsZC5cbiAgICAgKlxuICAgICAqICoqTGlua3M6KipcbiAgICAgKlxuICAgICAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpYmlsaXR5L3VpLWNvbXBvbmVudHMvYXBwLXBhZ2UtY29tcG9uZW50cy9wYWdlLWhlYWRlciNwYWdlaGVhZGVyLXByaW1hcnlhY3Rpb24pXG4gICAgICovXG4gICAgUHJpbWFyeUFjdGlvbjogY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnUGFnZUhlYWRlclByaW1hcnlBY3Rpb24nKSxcbiAgICAvKipcbiAgICAgKiBUaGUgYFBhZ2VIZWFkZXIuU2Vjb25kYXJ5QWN0aW9uc2AgY29tcG9uZW50IGdyb3VwcyBhZGRpdGlvbmFsIGFjdGlvbnMgaW50byBhIG1lbnUgaW4gdGhlIHBhZ2UgaGVhZGVyLiBVc2UgaXQgYXMgYSBjaGlsZCBvZiBgUGFnZUhlYWRlcmAsIHdpdGggb25lIG9yIG1vcmUgYFBhZ2VIZWFkZXIuUGFnZUxpbmtgIG9yIGBQYWdlSGVhZGVyLkxpbmtgIGNvbXBvbmVudHMgYXMgaXRzIGNoaWxkcmVuLlxuICAgICAqXG4gICAgICogKipMaW5rczoqKlxuICAgICAqXG4gICAgICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2liaWxpdHkvdWktY29tcG9uZW50cy9hcHAtcGFnZS1jb21wb25lbnRzL3BhZ2UtaGVhZGVyI3BhZ2VoZWFkZXItc2Vjb25kYXJ5YWN0aW9ucylcbiAgICAgKi9cbiAgICBTZWNvbmRhcnlBY3Rpb25zOiBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdQYWdlSGVhZGVyU2Vjb25kYXJ5QWN0aW9ucycpLFxufTtcbi8qKlxuICogVGhlIGBQYWdlSGVhZGVyYCBjb21wb25lbnQgcmVuZGVycyB0aGUgYWN0aW9ucyB3aXRoaW4gdGhlIGhlYWRlciBvZiB0aGUgcGFnZS4gSXQgYWNjZXB0cyBgUHJpbWFyeUFjdGlvbmAgYW5kIGBTZWNvbmRhcnlBY3Rpb25zYCBhcyBjaGlsZHJlbi5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9hcHAtcGFnZS1jb21wb25lbnRzL3BhZ2UtaGVhZGVyKVxuICovXG5leHBvcnQgY29uc3QgUGFnZUhlYWRlciA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlQ29tcG91bmRSZWFjdENvbXBvbmVudCgnUGFnZUhlYWRlcicsIHsgY29tcG91bmRDb21wb25lbnRQcm9wZXJ0aWVzOiBQYWdlSGVhZGVyU3ViQ29tcG9uZW50cyB9KTtcbi8qKlxuICogVGhlIGBQYWdlTGlua2AgY29tcG9uZW50IHJlbmRlcnMgYSBsaW5rIHRoYXQgbmF2aWdhdGVzIHRvIGFub3RoZXIgcGFnZSBpbiB5b3VyIGFwcC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2liaWxpdHkvdWktY29tcG9uZW50cy9hcHAtcGFnZS1jb21wb25lbnRzL3BhZ2UtbGluaylcbiAqL1xuZXhwb3J0IGNvbnN0IFBhZ2VMaW5rID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnUGFnZUxpbmsnKTtcbi8qKlxuICogVGhlIGBQYWdlU2lkZU5hdkl0ZW1gIGNvbXBvbmVudCByZW5kZXJzIGEgc2luZ2xlIGVudHJ5IGluIGEgYFNpZGVOYXZgIGZvciBhcHAgcGFnZXMuIFVzZSBgdG9gIGFuZCBgcGFyYW1zYCB0byBsaW5rIHRvIGFub3RoZXIgYXBwIHBhZ2UsIHRoZSBzYW1lIHdheSBhcyBgUGFnZUxpbmtgLiBUaGUgaXRlbSBpcyBhY3RpdmUgd2hlbiB0aGUgY3VycmVudCBwYWdlIG1hdGNoZXMgYHRvYC4gTmVzdCBgUGFnZVNpZGVOYXZJdGVtYCBjb21wb25lbnRzIGluc2lkZSB0byBjcmVhdGUgYSBjb2xsYXBzaWJsZSBncm91cCwgd2hpY2ggb3BlbnMgYnkgZGVmYXVsdCB3aGVuIG9uZSBvZiBpdHMgbmVzdGVkIGl0ZW1zIG1hdGNoZXMgdGhlIGN1cnJlbnQgcGFnZS4gVG8gZ3JvdXAgaXRlbXMgd2l0aG91dCBsaW5raW5nIHRoZSBncm91cCBpdHNlbGYsIHVzZSBgU2lkZU5hdkl0ZW1gLlxuICpcbiAqIExlYXZlIGB2YWx1ZWAgdW5zZXQgb24gdGhlIGBTaWRlTmF2YC4gQW4gaXRlbSBpcyBhY3RpdmUgaWYgaXQgbWF0Y2hlcyB0aGUgcm91dGUgb3IgaWYgaXRzIGB2YWx1ZWAgbWF0Y2hlcyB0aGUgYFNpZGVOYXZgJ3MgYHZhbHVlYCwgc28gc2V0dGluZyBib3RoIGNhbiBoaWdobGlnaHQgbW9yZSB0aGFuIG9uZSBpdGVtLlxuICpcbiAqIFRoZSBoaWdobGlnaHQgYmVoaW5kIGFuIGl0ZW0gZXh0ZW5kcyAxMnB4IGJleW9uZCB0aGUgbGVmdCBlZGdlIG9mIHRoZSBuYXZpZ2F0aW9uLCBhbmQgdGhlIGNvbnRhaW5lciB0aGUgbmF2aWdhdGlvbiBzaXRzIGluIGNhbiBjdXQgaXQgb2ZmLiBXcmFwIGBTaWRlTmF2YCBpbiBhIGBCb3hgIHdpdGggYHBhZGRpbmc9XCJzbVwiYCB0byBsZWF2ZSByb29tIGZvciBpdC5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgdHN4XG4gKiBpbXBvcnQgeyBCb3gsIFNpZGVOYXYgfSBmcm9tICdAaHVic3BvdC91aS1leHRlbnNpb25zJztcbiAqIGltcG9ydCB7IFBhZ2VTaWRlTmF2SXRlbSB9IGZyb20gJ0BodWJzcG90L3VpLWV4dGVuc2lvbnMvcGFnZXMnO1xuICpcbiAqIGNvbnN0IFBhZ2VMYXlvdXQgPSAoKSA9PiB7XG4gKiAgIHJldHVybiAoXG4gKiAgICAgPEJveCBwYWRkaW5nPVwic21cIj5cbiAqICAgICAgIDxTaWRlTmF2IGhlYWRpbmdUZXh0PVwiTmF2aWdhdGlvblwiPlxuICogICAgICAgICA8UGFnZVNpZGVOYXZJdGVtIHRpdGxlPVwiSG9tZVwiIHRvPVwiL1wiIC8+XG4gKiAgICAgICAgIDxQYWdlU2lkZU5hdkl0ZW0gdGl0bGU9XCJEb2NzXCIgdG89XCIvZG9jc1wiIC8+XG4gKiAgICAgICA8L1NpZGVOYXY+XG4gKiAgICAgPC9Cb3g+XG4gKiAgICk7XG4gKiB9O1xuICogYGBgXG4gKi9cbmV4cG9ydCBjb25zdCBQYWdlU2lkZU5hdkl0ZW0gPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdQYWdlU2lkZU5hdkl0ZW0nLCB7IGZyYWdtZW50UHJvcHM6IFtcImljb25MZWZ0XCIsIFwiaWNvblJpZ2h0XCJdIH0pO1xuLyoqXG4gKiBUaGUgYFBhZ2VUaXRsZWAgY29tcG9uZW50IHJlbmRlcnMgdGhlIGhlYWRpbmcgb2YgYW4gYXBwIHBhZ2UgYW5kIHNldHMgdGhlIGJyb3dzZXIgdGFiIHRpdGxlLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaWJpbGl0eS91aS1jb21wb25lbnRzL2FwcC1wYWdlLWNvbXBvbmVudHMvcGFnZS10aXRsZSlcbiAqL1xuZXhwb3J0IGNvbnN0IFBhZ2VUaXRsZSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1BhZ2VUaXRsZScpO1xuLyoqXG4gKiBUaGUgUGFuZWwgY29tcG9uZW50IHJlbmRlcnMgYSBwYW5lbCBvdmVybGF5IG9uIHRoZSByaWdodCBzaWRlIG9mIHRoZSBwYWdlIGFuZCBjb250YWlucyBvdGhlciBjb21wb25lbnRzLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvcGFuZWwpXG4gKiAtIFtPdmVybGF5IEV4YW1wbGVdKGh0dHBzOi8vZ2l0aHViLmNvbS9IdWJTcG90L3VpLWV4dGVuc2lvbnMtZXhhbXBsZXMvdHJlZS9tYWluL292ZXJsYXktZXhhbXBsZSlcbiAqIC0gW0Rlc2lnbiBQYXR0ZXJuIEV4YW1wbGVzXShodHRwczovL2dpdGh1Yi5jb20vSHViU3BvdC91aS1leHRlbnNpb25zLWV4YW1wbGVzL3RyZWUvbWFpbi9kZXNpZ24tcGF0dGVybnMjcGFuZWwpXG4gKi9cbmV4cG9ydCBjb25zdCBQYW5lbCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1BhbmVsJyk7XG4vKipcbiAqIFRoZSBgUGFuZWxCb2R5YCBjb21wb25lbnQgaXMgYSBjb250YWluZXIgdGhhdCB3cmFwcyB0aGUgcGFuZWwncyBjb250ZW50IGFuZCBtYWtlcyBpdCBzY3JvbGxhYmxlLiBJbmNsdWRlIG9ubHkgb25lIGBQYW5lbEJvZHlgIGNvbXBvbmVudCBwZXIgYFBhbmVsYC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3BhbmVsKVxuICogLSBbT3ZlcmxheSBFeGFtcGxlXShodHRwczovL2dpdGh1Yi5jb20vSHViU3BvdC91aS1leHRlbnNpb25zLWV4YW1wbGVzL3RyZWUvbWFpbi9vdmVybGF5LWV4YW1wbGUpXG4gKi9cbmV4cG9ydCBjb25zdCBQYW5lbEJvZHkgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdQYW5lbEJvZHknKTtcbi8qKlxuICogVGhlIGBQYW5lbEZvb3RlcmAgaXMgYSBzdGlja3kgZm9vdGVyIGNvbXBvbmVudCBkaXNwbGF5ZWQgYXQgdGhlIGJvdHRvbSBvZiBhIGBQYW5lbGAgY29tcG9uZW50LiBVc2UgdGhpcyBjb21wb25lbnQgdG8gZGlzcGxheSBhY3Rpb25zIG9yIG90aGVyIGNvbnRlbnQgdGhhdCBzaG91bGQgYmUgdmlzaWJsZSBhdCBhbGwgdGltZXMuIEluY2x1ZGUgb25seSBvbmUgYFBhbmVsRm9vdGVyYCBjb21wb25lbnQgcGVyIGBQYW5lbGAuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9wYW5lbClcbiAqIC0gW092ZXJsYXkgRXhhbXBsZV0oaHR0cHM6Ly9naXRodWIuY29tL0h1YlNwb3QvdWktZXh0ZW5zaW9ucy1leGFtcGxlcy90cmVlL21haW4vb3ZlcmxheS1leGFtcGxlKVxuICovXG5leHBvcnQgY29uc3QgUGFuZWxGb290ZXIgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdQYW5lbEZvb3RlcicpO1xuLyoqXG4gKiBUaGUgYFBhbmVsU2VjdGlvbmAgY29tcG9uZW50IGlzIGEgY29udGFpbmVyIHRoYXQgYWRkcyBwYWRkaW5nIGFuZCBib3R0b20gbWFyZ2luIHRvIHByb3ZpZGUgc3BhY2luZyBiZXR3ZWVuIGNvbnRlbnQuIFVzZSB0aGUgYFBhbmVsU2VjdGlvbmAgY29tcG9uZW50IHRvIHNlcGFyYXRlIGNvbnRlbnQgd2l0aGluIGEgYFBhbmVsQm9keWAuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy9wYW5lbClcbiAqIC0gW092ZXJsYXkgRXhhbXBsZV0oaHR0cHM6Ly9naXRodWIuY29tL0h1YlNwb3QvdWktZXh0ZW5zaW9ucy1leGFtcGxlcy90cmVlL21haW4vb3ZlcmxheS1leGFtcGxlKVxuICovXG5leHBvcnQgY29uc3QgUGFuZWxTZWN0aW9uID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnUGFuZWxTZWN0aW9uJyk7XG4vKipcbiAqIFRoZSBgUGllQ2hhcnRgIGNvbXBvbmVudCByZW5kZXJzIGEgcGllIGNoYXJ0IGZvciB2aXN1YWxpemluZyBkYXRhLiBUaGlzIHR5cGUgb2YgY2hhcnQgaXMgYmVzdCBzdWl0ZWQgZm9yIHNob3dpbmcgaG93IHBhcnRzIG1ha2UgdXAgYSB3aG9sZSwgc3VjaCBhcyB0aGUgc2hhcmUgb2YgZGVhbHMgaW4gZWFjaCBwaXBlbGluZSBzdGFnZS4gVXNlIGBCYXJDaGFydGAgaW5zdGVhZCB3aGVuIGNvbXBhcmluZyBtYW55IGNhdGVnb3JpZXMgb3IgdmFsdWVzIHRoYXQgYXJlIGNsb3NlIGluIHNpemUuXG4gKlxuICogRWFjaCBzbGljZSBpcyBhIHJvdyBvZiBgZGF0YWAuIFNldCBgZmllbGRzLmNhdGVnb3J5YCB0byB0aGUgZmllbGQgdGhhdCBuYW1lcyBlYWNoIHNsaWNlLCBhbmQgYGZpZWxkcy52YWx1ZWAgdG8gdGhlIG51bWVyaWMgZmllbGQgdGhhdCBzZXRzIGl0cyBzaXplLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGB0c3hcbiAqIGltcG9ydCB7IFBpZUNoYXJ0IH0gZnJvbSAnQGh1YnNwb3QvdWktZXh0ZW5zaW9ucy9leHBlcmltZW50YWwnO1xuICpcbiAqIGNvbnN0IEV4dGVuc2lvbiA9ICgpID0+IHtcbiAqICAgY29uc3QgZGVhbHMgPSBbXG4gKiAgICAgeyBzdGFnZTogJ1F1YWxpZmllZCcsIGNvdW50OiA4IH0sXG4gKiAgICAgeyBzdGFnZTogJ1Byb3Bvc2FsJywgY291bnQ6IDUgfSxcbiAqICAgICB7IHN0YWdlOiAnQ2xvc2VkIHdvbicsIGNvdW50OiAzIH0sXG4gKiAgIF07XG4gKiAgIHJldHVybiAoXG4gKiAgICAgPFBpZUNoYXJ0XG4gKiAgICAgICBkYXRhPXtkZWFsc31cbiAqICAgICAgIGZpZWxkcz17e1xuICogICAgICAgICBjYXRlZ29yeTogeyBmaWVsZDogJ3N0YWdlJyB9LFxuICogICAgICAgICB2YWx1ZTogeyBmaWVsZDogJ2NvdW50JywgbGFiZWw6ICdEZWFscycgfSxcbiAqICAgICAgIH19XG4gKiAgICAgICBvcHRpb25zPXt7IHNob3dMZWdlbmQ6IHRydWUsIHNob3dUb29sdGlwczogdHJ1ZSB9fVxuICogICAgIC8+XG4gKiAgICk7XG4gKiB9O1xuICogYGBgXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxQaWVDaGFydCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0V4cGVyaW1lbnRhbFBpZUNoYXJ0Jyk7XG4vKipcbiAqIFRoZSBgUHJvZ3Jlc3NCYXJgIGNvbXBvbmVudCByZW5kZXJzIGEgdmlzdWFsIGluZGljYXRvciBzaG93aW5nIGEgbnVtZXJpYyBhbmQvb3IgcGVyY2VudGFnZS1iYXNlZCByZXByZXNlbnRhdGlvbiBvZiBwcm9ncmVzcy4gVGhlIHBlcmNlbnRhZ2UgaXMgY2FsY3VsYXRlZCBiYXNlZCBvbiB0aGUgbWF4aW11bSBwb3NzaWJsZSB2YWx1ZSBzcGVjaWZpZWQgaW4gdGhlIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3Byb2dyZXNzLWJhcilcbiAqL1xuZXhwb3J0IGNvbnN0IFByb2dyZXNzQmFyID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnUHJvZ3Jlc3NCYXInKTtcbi8qKlxuICogVGhlIGBSYWRpb0J1dHRvbmAgY29tcG9uZW50IHJlbmRlcnMgYSBzaW5nbGUgcmFkaW8gaW5wdXQuIENvbW1vbmx5IHVzZWQgd2l0aGluIHRoZSBgRm9ybWAgY29tcG9uZW50LiBJZiB5b3Ugd2FudCB0byBkaXNwbGF5IG11bHRpcGxlIHJhZGlvIGlucHV0cywgeW91IHNob3VsZCB1c2UgYFRvZ2dsZUdyb3VwYCBpbnN0ZWFkLCBhcyBpdCBjb21lcyB3aXRoIGV4dHJhIGxvZ2ljIGZvciBoYW5kbGluZyBtdWx0aXBsZSBpbnB1dHMuXG4gKi9cbmV4cG9ydCBjb25zdCBSYWRpb0J1dHRvbiA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1JhZGlvQnV0dG9uJyk7XG4vKipcbiAqIFRoZSBgUmFkaW9CdXR0b25gIGNvbXBvbmVudCByZW5kZXJzIGEgc2luZ2xlIHJhZGlvIGlucHV0LiBDb21tb25seSB1c2VkIHdpdGhpbiB0aGUgYEZvcm1gIGNvbXBvbmVudC4gSWYgeW91IHdhbnQgdG8gZGlzcGxheSBtdWx0aXBsZSByYWRpbyBpbnB1dHMsIHlvdSBzaG91bGQgdXNlIGBUb2dnbGVHcm91cGAgaW5zdGVhZCwgYXMgaXQgY29tZXMgd2l0aCBleHRyYSBsb2dpYyBmb3IgaGFuZGxpbmcgbXVsdGlwbGUgaW5wdXRzLlxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsUmFkaW9CdXR0b24gPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxSYWRpb0J1dHRvbicpO1xuLyoqXG4gKiBUaGUgYFNjb3JlQ2lyY2xlYCBjb21wb25lbnQgZGlzcGxheXMgYSBzY29yZSB2YWx1ZSAoMC0xMDApIGFzIGEgY2lyY3VsYXIgcHJvZ3Jlc3MgaW5kaWNhdG9yIHdpdGggY29sb3ItY29kZWQgYmFuZHMuXG4gKiBTY29yZXMgYXJlIGNvbG9yLWNvZGVkOiAwLTMyIChhbGVydC9yZWQpLCAzMy02NSAod2FybmluZy95ZWxsb3cpLCA2Ni0xMDAgKHN1Y2Nlc3MvZ3JlZW4pLlxuICogQGV4YW1wbGVcbiAqIGBgYHRzeFxuICogICA8U2NvcmVDaXJjbGUgc2NvcmU9ezc1fSAvPlxuICogYGBgXG4gKi9cbmV4cG9ydCBjb25zdCBTY29yZUNpcmNsZSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1Njb3JlQ2lyY2xlJyk7XG4vKipcbiAqIFRoZSBgU2VhcmNoSW5wdXRgIGNvbXBvbmVudCByZW5kZXJzIGEgc2VhcmNoIGlucHV0IGZpZWxkLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtTZWFyY2hJbnB1dCBEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvc2VhcmNoLWlucHV0KVxuICovXG5leHBvcnQgY29uc3QgU2VhcmNoSW5wdXQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdTZWFyY2hJbnB1dCcpO1xuLyoqXG4gKiBUaGUgYFNlYXJjaElucHV0YCBjb21wb25lbnQgcmVuZGVycyBhIHNlYXJjaCBpbnB1dCBmaWVsZC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbU2VhcmNoSW5wdXQgRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3NlYXJjaC1pbnB1dClcbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbFNlYXJjaElucHV0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsU2VhcmNoSW5wdXQnKTtcbi8qKlxuICogVGhlIGBTZWxlY3RgIGNvbXBvbmVudCByZW5kZXJzIGEgZHJvcGRvd24gbWVudSBzZWxlY3QgZmllbGQgd2hlcmUgYSB1c2VyIGNhbiBzZWxlY3QgYSBzaW5nbGUgdmFsdWUuIEEgc2VhcmNoIGJhciB3aWxsIGJlIGF1dG9tYXRpY2FsbHkgaW5jbHVkZWQgd2hlbiB0aGVyZSBhcmUgbW9yZSB0aGFuIHNldmVuIG9wdGlvbnMuIExpa2Ugb3RoZXIgaW5wdXRzLCB0aGlzIGNvbXBvbmVudCBzaG91bGQgYmUgdXNlZCB3aXRoaW4gYSBgRm9ybWAgdGhhdCBoYXMgYSBzdWJtaXQgYnV0dG9uLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvc2VsZWN0KVxuICovXG5leHBvcnQgY29uc3QgU2VsZWN0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnU2VsZWN0Jyk7XG4vKipcbiAqIFRoZSBgU2VsZWN0YCBjb21wb25lbnQgcmVuZGVycyBhIGRyb3Bkb3duIG1lbnUgc2VsZWN0IGZpZWxkIHdoZXJlIGEgdXNlciBjYW4gc2VsZWN0IGEgc2luZ2xlIHZhbHVlLiBBIHNlYXJjaCBiYXIgd2lsbCBiZSBhdXRvbWF0aWNhbGx5IGluY2x1ZGVkIHdoZW4gdGhlcmUgYXJlIG1vcmUgdGhhbiBzZXZlbiBvcHRpb25zLiBMaWtlIG90aGVyIGlucHV0cywgdGhpcyBjb21wb25lbnQgc2hvdWxkIGJlIHVzZWQgd2l0aGluIGEgYEZvcm1gIHRoYXQgaGFzIGEgc3VibWl0IGJ1dHRvbi5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3NlbGVjdClcbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbFNlbGVjdCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0V4cGVyaW1lbnRhbFNlbGVjdCcpO1xuLyoqXG4gKiBUaGUgYFNldHRpbmdzVmlld2AgY29tcG9uZW50IHdyYXBzIGEgc2V0dGluZ3MgcGFnZSBhbmQgY2FuIHNob3cgYSBzYXZlIGJhciB3aXRoIHNhdmUgYW5kIGNhbmNlbCBidXR0b25zLlxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsU2V0dGluZ3NWaWV3ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsU2V0dGluZ3NWaWV3Jyk7XG4vKipcbiAqIFRoZSBgU2lkZU5hdmAgY29tcG9uZW50IHJlbmRlcnMgYSB2ZXJ0aWNhbCBuYXZpZ2F0aW9uIG1lbnUuIFVzZSBpdCB3aXRoIGBTaWRlTmF2SXRlbWAgY29tcG9uZW50cyB0byBsaW5rIGJldHdlZW4gcGFnZXMgb3Igc2VjdGlvbnMgb2YgeW91ciBleHRlbnNpb24uIFNldCBgdmFsdWVgIG9uIGBTaWRlTmF2YCBhbmQgb24gZWFjaCBgU2lkZU5hdkl0ZW1gIHRvIG1hcmsgdGhlIGN1cnJlbnQgaXRlbSBhcyBhY3RpdmUuXG4gKlxuICogVGhlIGhpZ2hsaWdodCBiZWhpbmQgYW4gaXRlbSBleHRlbmRzIDEycHggYmV5b25kIHRoZSBsZWZ0IGVkZ2Ugb2YgdGhlIG5hdmlnYXRpb24sIGFuZCB0aGUgY29udGFpbmVyIHRoZSBuYXZpZ2F0aW9uIHNpdHMgaW4gY2FuIGN1dCBpdCBvZmYuIFdyYXAgYFNpZGVOYXZgIGluIGEgYEJveGAgd2l0aCBgcGFkZGluZz1cInNtXCJgIHRvIGxlYXZlIHJvb20gZm9yIGl0LlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGB0c3hcbiAqIGltcG9ydCB7IEJveCwgU2lkZU5hdiwgU2lkZU5hdkl0ZW0gfSBmcm9tICdAaHVic3BvdC91aS1leHRlbnNpb25zJztcbiAqXG4gKiBjb25zdCBFeHRlbnNpb24gPSAoKSA9PiB7XG4gKiAgIHJldHVybiAoXG4gKiAgICAgPEJveCBwYWRkaW5nPVwic21cIj5cbiAqICAgICAgIDxTaWRlTmF2IHZhbHVlPVwib3ZlcnZpZXdcIiBoZWFkaW5nVGV4dD1cIk5hdmlnYXRpb25cIj5cbiAqICAgICAgICAgPFNpZGVOYXZJdGVtIHZhbHVlPVwib3ZlcnZpZXdcIiB0aXRsZT1cIk92ZXJ2aWV3XCIgaHJlZj1cIi9cIiAvPlxuICogICAgICAgICA8U2lkZU5hdkl0ZW0gdmFsdWU9XCJzZXR0aW5nc1wiIHRpdGxlPVwiU2V0dGluZ3NcIiBocmVmPVwiL3NldHRpbmdzXCIgLz5cbiAqICAgICAgIDwvU2lkZU5hdj5cbiAqICAgICA8L0JveD5cbiAqICAgKTtcbiAqIH07XG4gKiBgYGBcbiAqL1xuZXhwb3J0IGNvbnN0IFNpZGVOYXYgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdTaWRlTmF2Jyk7XG4vKipcbiAqIFRoZSBgU2lkZU5hdkl0ZW1gIGNvbXBvbmVudCByZW5kZXJzIGEgc2luZ2xlIGVudHJ5IGluIGEgYFNpZGVOYXZgLiBVc2UgYGhyZWZgIHRvIGxpbmsgdG8gYSBVUkwsIG9yIGBvbkNsaWNrYCB0byBydW4gY3VzdG9tIGxvZ2ljLiBOZXN0IGBTaWRlTmF2SXRlbWAgY29tcG9uZW50cyBpbnNpZGUgYW5vdGhlciBgU2lkZU5hdkl0ZW1gIHRvIGNyZWF0ZSBhIGNvbGxhcHNpYmxlIGdyb3VwLlxuICovXG5leHBvcnQgY29uc3QgU2lkZU5hdkl0ZW0gPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdTaWRlTmF2SXRlbScsIHsgZnJhZ21lbnRQcm9wczogW1wiaWNvbkxlZnRcIiwgXCJpY29uUmlnaHRcIl0gfSk7XG4vKipcbiAqIFRoZSBgU3BhY2VyYCBjb21wb25lbnQgcmVuZGVycyB2ZXJ0aWNhbCBzcGFjZSBiZXR3ZWVuIGNvbXBvbmVudHMuIFVzZSB0aGlzIGNvbXBvbmVudFxuICogdG8gYWRkIGNvbnNpc3RlbnQgc3BhY2luZyB3aXRob3V0IHVzaW5nIGVtcHR5IHdyYXBwZXIgY29tcG9uZW50cy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3NwYWNlcilcbiAqL1xuZXhwb3J0IGNvbnN0IFNwYWNlciA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1NwYWNlcicpO1xuLyoqXG4gKiBUaGUgYFN0YWNrYCBjb21wb25lbnQgYXJyYW5nZXMgaXRzIGNoaWxkcmVuIHZlcnRpY2FsbHkgd2l0aCBjb25maWd1cmFibGUgZ2FwLCBhbGlnbm1lbnQsIGFuZCBqdXN0aWZpY2F0aW9uLiBVc2UgdGhpcyBjb21wb25lbnQgdG8gY3JlYXRlIHZlcnRpY2FsIGxheW91dHMgd2hlcmUgc3BhY2luZyBhbmQgYWxpZ25tZW50IGJldHdlZW4gaXRlbXMgbmVlZCB0byBiZSBjb250cm9sbGVkLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvc3RhY2spXG4gKi9cbmV4cG9ydCBjb25zdCBTdGFjayA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1N0YWNrJyk7XG4vKipcbiAqIFRoZSBgU3RhY2syYCBjb21wb25lbnQgc3RhY2tzIGl0cyBjaGlsZHJlbiB2ZXJ0aWNhbGx5IHdpdGggYSBnYXAgYmV0d2VlbiB0aGVtLlxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsU3RhY2syID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsU3RhY2syJyk7XG4vKipcbiAqIFRoZSBgU3RhdGlzdGljc2AgY29tcG9uZW50IHJlbmRlcnMgYSB2aXN1YWwgc3BvdGxpZ2h0IG9mIG9uZSBvciBtb3JlIGRhdGEgcG9pbnRzLiBJbmNsdWRlcyB0aGUgYFN0YXRpc3RpY3NJdGVtYCBhbmQgYFN0YXRpc3RpY3NUcmVuZGAgc3ViY29tcG9uZW50cy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3N0YXRpc3RpY3MpXG4gKi9cbmV4cG9ydCBjb25zdCBTdGF0aXN0aWNzID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnU3RhdGlzdGljcycpO1xuLyoqXG4gKiBUaGUgYFN0YXRpc3RpY3NJdGVtYCBjb21wb25lbnQgcmVuZGVycyBhIHNpbmdsZSBkYXRhIHBvaW50IHdpdGhpbiBhIGBTdGF0aXN0aWNzYCBjb21wb25lbnQuIFVzZSB0aGlzIGNvbXBvbmVudCB0byBkaXNwbGF5IGEgc2luZ2xlIGRhdGEgcG9pbnQsIHN1Y2ggYXMgYSBudW1iZXIgb3IgcGVyY2VudGFnZS5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3N0YXRpc3RpY3MpXG4gKi9cbmV4cG9ydCBjb25zdCBTdGF0aXN0aWNzSXRlbSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1N0YXRpc3RpY3NJdGVtJyk7XG4vKipcbiAqIFRoZSBgU3RhdGlzdGljc1RyZW5kYCBjb21wb25lbnQgcmVuZGVycyBhIHBlcmNlbnRhZ2UgdHJlbmQgdmFsdWUgYW5kIGRpcmVjdGlvbiBhbG9uc2lkZSBhIGBTdGF0aXN0aWNzSXRlbWAgY29tcG9uZW50LiBVc2UgdGhpcyBjb21wb25lbnQgd2l0aGluIHRoZSBgU3RhdGlzdGljc0l0ZW1gIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3N0YXRpc3RpY3MpXG4gKi9cbmV4cG9ydCBjb25zdCBTdGF0aXN0aWNzVHJlbmQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdTdGF0aXN0aWNzVHJlbmQnKTtcbi8qKlxuICogVGhlIGBTdGF0dXNUYWdgIGNvbXBvbmVudCByZW5kZXJzIGEgdmlzdWFsIGluZGljYXRvciB0byBkaXNwbGF5IHRoZSBjdXJyZW50IHN0YXR1cyBvZiBhbiBpdGVtLiBTdGF0dXMgdGFncyBjYW4gYmUgc3RhdGljIG9yIGNsaWNrYWJsZS5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3N0YXR1cy10YWcpXG4gKiAtIFtWYXJpYW50c10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3N0YXR1cy10YWcjdmFyaWFudHMpXG4gKi9cbmV4cG9ydCBjb25zdCBTdGF0dXNUYWcgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdTdGF0dXNUYWcnKTtcbi8qKlxuICogVGhlIGBTdGVwSW5kaWNhdG9yYCBjb21wb25lbnQgcmVuZGVycyBhbiBpbmRpY2F0b3IgdG8gc2hvdyB0aGUgY3VycmVudCBzdGVwIG9mIGEgbXVsdGktc3RlcCBwcm9jZXNzLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvc3RlcC1pbmRpY2F0b3IpXG4gKi9cbmV4cG9ydCBjb25zdCBTdGVwSW5kaWNhdG9yID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnU3RlcEluZGljYXRvcicpO1xuLyoqXG4gKiBUaGUgYFN0ZXBwZXJJbnB1dGAgY29tcG9uZW50IHJlbmRlcnMgYSBudW1iZXIgaW5wdXQgZmllbGQgdGhhdCBjYW4gYmUgaW5jcmVhc2VkIG9yIGRlY3JlYXNlZCBieSBhIHNldCBudW1iZXIuIENvbW1vbmx5IHVzZWQgd2l0aGluIHRoZSBgRm9ybWAgY29tcG9uZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvc3RlcHBlci1pbnB1dClcbiAqL1xuZXhwb3J0IGNvbnN0IFN0ZXBwZXJJbnB1dCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1N0ZXBwZXJJbnB1dCcpO1xuLyoqXG4gKiBUaGUgYFN0ZXBwZXJJbnB1dGAgY29tcG9uZW50IHJlbmRlcnMgYSBudW1iZXIgaW5wdXQgZmllbGQgdGhhdCBjYW4gYmUgaW5jcmVhc2VkIG9yIGRlY3JlYXNlZCBieSBhIHNldCBudW1iZXIuIENvbW1vbmx5IHVzZWQgd2l0aGluIHRoZSBgRm9ybWAgY29tcG9uZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvc3RlcHBlci1pbnB1dClcbiAqXG4gKiBAZXhwZXJpbWVudGFsIFRoaXMgY29tcG9uZW50IGlzIGV4cGVyaW1lbnRhbC4gQXZvaWQgdXNpbmcgaXQgaW4gcHJvZHVjdGlvbiBkdWUgdG8gcG90ZW50aWFsIGJyZWFraW5nIGNoYW5nZXMuIFlvdXIgZmVlZGJhY2sgaXMgdmFsdWFibGUgZm9yIGltcHJvdmVtZW50cy4gU3RheSB0dW5lZCBmb3IgdXBkYXRlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IEV4cGVyaW1lbnRhbFN0ZXBwZXJJbnB1dCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0V4cGVyaW1lbnRhbFN0ZXBwZXJJbnB1dCcpO1xuLyoqXG4gKiBFYWNoIGBUYWJgIHJlcHJlc2VudHMgYSBzaW5nbGUgdGFiIChvciBcInZpZXdcIikgd2l0aGluIHRoZSBwYXJlbnQgYFRhYnNgIGNvbXBvbmVudC5cbiAqIEBleGFtcGxlXG4gKiBgYGB0c3hcbiAqIDxUYWJzIGRlZmF1bHRTZWxlY3RlZD1cIjFcIj5cbiAqICAgPFRhYiB0YWJJZD1cIjFcIj5GaXJzdCB0YWIgY29udGVudDwvVGFiPlxuICogICA8VGFiIHRhYklkPVwiMlwiPlNlY29uZCB0YWIgY29udGVudDwvVGFiPlxuICogPC9UYWJzPlxuICogYGBgXG4gKlxuICogKipMaW5rczoqKlxuICogLSBbRG9jdW1lbnRhdGlvbl0oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RhYnMpXG4gKiAtIFtUYWJzIEV4YW1wbGVdKGh0dHBzOi8vZ2l0aHViLmNvbS9odWJzcG90ZGV2L3VpZS10YWJiZWQtcHJvZHVjdC1jYXJvdXNlbClcbiAqL1xuZXhwb3J0IGNvbnN0IFRhYiA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1RhYicpO1xuLyoqXG4gKiBUaGUgYFRhYmxlYCBjb21wb25lbnQgcmVuZGVycyBhIHRhYmxlLiBUbyBmb3JtYXQgdGhlIHRhYmxlLCB1c2UgdGhlIHN1YmNvbXBvbmVudHMgYFRhYmxlSGVhZGAsIGBUYWJsZVJvd2AsIGBUYWJsZUhlYWRlcmAsIGBUYWJsZUJvZHlgLCBgVGFibGVDZWxsYGFuZCBgVGFibGVGb290ZXJgLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvdGFibGUpXG4gKiAtIFtEZXNpZ24gUGF0dGVybiBFeGFtcGxlXShodHRwczovL2dpdGh1Yi5jb20vSHViU3BvdC91aS1leHRlbnNpb25zLWV4YW1wbGVzL3RyZWUvbWFpbi9kZXNpZ24tcGF0dGVybnMjdGFibGUpXG4gKi9cbmV4cG9ydCBjb25zdCBUYWJsZSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1RhYmxlJyk7XG4vKipcbiAqIFRoZSBgVGFibGVCb2R5YCBjb21wb25lbnQgcmVuZGVycyB0aGUgYm9keSAocm93cyBhbmQgY2VsbHMpIG9mIGEgdGFibGUgd2l0aGluIHRoZSBgVGFibGVgIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RhYmxlKVxuICovXG5leHBvcnQgY29uc3QgVGFibGVCb2R5ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnVGFibGVCb2R5Jyk7XG4vKipcbiAqIFRoZSBgVGFibGVDZWxsYCBjb21wb25lbnQgcmVuZGVycyBpbmRpdmlkdWFsIGNlbGxzIHdpdGhpbiB0aGUgYFRhYmxlQm9keWAgY29tcG9uZW50LlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvdGFibGUpXG4gKi9cbmV4cG9ydCBjb25zdCBUYWJsZUNlbGwgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdUYWJsZUNlbGwnKTtcbi8qKlxuICogVGhlIGBUYWJsZUZvb3RlcmAgY29tcG9uZW50IHJlbmRlcnMgYSBmb290ZXIgd2l0aGluIGEgYFRhYmxlYCBjb21wb25lbnQuIFVzZSB0aGlzIGNvbXBvbmVudCB0byBkaXNwbGF5IHRvdGFscyBvciBvdGhlciBzdW1tYXJ5IGluZm9ybWF0aW9uLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvdGFibGUpXG4gKi9cbmV4cG9ydCBjb25zdCBUYWJsZUZvb3RlciA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1RhYmxlRm9vdGVyJyk7XG4vKipcbiAqIFRoZSBgVGFibGVIZWFkYCBjb21wb25lbnQgcmVuZGVycyB0aGUgaGVhZGVyIHNlY3Rpb24gb2YgdGhlIGBUYWJsZWAgY29tcG9uZW50LCBjb250YWluaW5nIGNvbHVtbiBsYWJlbHMuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy90YWJsZSlcbiAqL1xuZXhwb3J0IGNvbnN0IFRhYmxlSGVhZCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1RhYmxlSGVhZCcpO1xuLyoqXG4gKiBUaGUgYFRhYmxlSGVhZGVyYCBjb21wb25lbnQgcmVuZGVycyBpbmRpdmlkdWFsIGNlbGxzIGNvbnRhaW5pbmcgYm9sZGVkIGNvbHVtbiBsYWJlbHMsIHdpdGhpbiBgVGFibGVIZWFkYC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RhYmxlKVxuICovXG5leHBvcnQgY29uc3QgVGFibGVIZWFkZXIgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdUYWJsZUhlYWRlcicpO1xuLyoqXG4gKiBUaGUgYFRhYmxlUm93YCBjb21wb25lbnQgcmVuZGVycyBhIHJvdyB3aXRoaW4gdGhlIGBUYWJsZUJvZHlgIG9yIGBUYWJsZUhlYWRgIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RhYmxlKVxuICovXG5leHBvcnQgY29uc3QgVGFibGVSb3cgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdUYWJsZVJvdycpO1xuLyoqXG4gKiBgVGFic2AgYWxsb3cgeW91IHRvIGdyb3VwIHJlbGF0ZWQgY29udGVudCBpbiBhIGNvbXBhY3Qgc3BhY2UsIGFsbG93aW5nIHVzZXJzIHRvIHN3aXRjaCBiZXR3ZWVuIHZpZXdzIHdpdGhvdXQgbGVhdmluZyB0aGUgcGFnZS5cbiAqIEBleGFtcGxlXG4gKiBgYGB0c3hcbiAqIDxUYWJzIGRlZmF1bHRTZWxlY3RlZD1cIjFcIj5cbiAqICAgPFRhYiB0YWJJZD1cIjFcIj5GaXJzdCB0YWIgY29udGVudDwvVGFiPlxuICogICA8VGFiIHRhYklkPVwiMlwiPlNlY29uZCB0YWIgY29udGVudDwvVGFiPlxuICogPC9UYWJzPlxuICogYGBgXG4gKlxuICogKipMaW5rczoqKlxuICogLSBbRG9jdW1lbnRhdGlvbl0oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RhYnMpXG4gKiAtIFtUYWJzIEV4YW1wbGVdKGh0dHBzOi8vZ2l0aHViLmNvbS9odWJzcG90ZGV2L3VpZS10YWJiZWQtcHJvZHVjdC1jYXJvdXNlbClcbiAqL1xuZXhwb3J0IGNvbnN0IFRhYnMgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdUYWJzJyk7XG4vKipcbiAqIFRoZSBgVGFnYCBjb21wb25lbnQgcmVuZGVycyBhIHRhZyB0byBsYWJlbCBvciBjYXRlZ29yaXplIGluZm9ybWF0aW9uIG9yIG90aGVyIGNvbXBvbmVudHMuIFRhZ3MgY2FuIGJlIHN0YXRpYyBvciBjbGlja2FibGUgZm9yIGludm9raW5nIGZ1bmN0aW9ucy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RhZylcbiAqL1xuZXhwb3J0IGNvbnN0IFRhZyA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1RhZycsIHsgZnJhZ21lbnRQcm9wczogW1wib3ZlcmxheVwiXSB9KTtcbi8qKlxuICogVGhlIGBUZXh0YCBjb21wb25lbnQgcmVuZGVycyB0ZXh0IHdpdGggZm9ybWF0dGluZyBvcHRpb25zLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvdGV4dClcbiAqL1xuZXhwb3J0IGNvbnN0IFRleHQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdUZXh0Jyk7XG4vKipcbiAqIFRoZSBgVGV4dEFyZWFgIGNvbXBvbmVudCByZW5kZXJzIGEgZmlsbGFibGUgdGV4dCBmaWVsZC4gTGlrZSBvdGhlciBpbnB1dHMsIHRoaXMgY29tcG9uZW50IHNob3VsZCBiZSB1c2VkIHdpdGhpbiBhIGBGb3JtYCB0aGF0IGhhcyBhIHN1Ym1pdCBidXR0b24uXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy90ZXh0LWFyZWEpXG4gKi9cbmV4cG9ydCBjb25zdCBUZXh0QXJlYSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1RleHRBcmVhJyk7XG4vKipcbiAqIFRoZSBgVGV4dEFyZWFgIGNvbXBvbmVudCByZW5kZXJzIGEgZmlsbGFibGUgdGV4dCBmaWVsZC4gTGlrZSBvdGhlciBpbnB1dHMsIHRoaXMgY29tcG9uZW50IHNob3VsZCBiZSB1c2VkIHdpdGhpbiBhIGBGb3JtYCB0aGF0IGhhcyBhIHN1Ym1pdCBidXR0b24uXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy90ZXh0LWFyZWEpXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxUZXh0QXJlYSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0V4cGVyaW1lbnRhbFRleHRBcmVhJyk7XG4vKipcbiAqIFRoZSBgVGlsZWAgY29tcG9uZW50IHJlbmRlcnMgYSBzcXVhcmUgdGlsZSB0aGF0IGNhbiBjb250YWluIG90aGVyIGNvbXBvbmVudHMuIFVzZSB0aGlzIGNvbXBvbmVudCB0byBjcmVhdGUgZ3JvdXBzIG9mIHJlbGF0ZWQgY29tcG9uZW50cy5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RpbGUpXG4gKi9cbmV4cG9ydCBjb25zdCBUaWxlID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnVGlsZScpO1xuLyoqXG4gKiBUaGUgYFRpbWVJbnB1dGAgY29tcG9uZW50IHJlbmRlcnMgYW4gaW5wdXQgZmllbGQgd2hlcmUgYSB1c2VyIGNhbiBzZWxlY3QgYSB0aW1lLiBDb21tb25seSB1c2VkIHdpdGhpbiB0aGUgYEZvcm1gIGNvbXBvbmVudC5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RpbWUtaW5wdXQpXG4gKi9cbmV4cG9ydCBjb25zdCBUaW1lSW5wdXQgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdUaW1lSW5wdXQnKTtcbi8qKlxuICogVGhlIGBUaW1lSW5wdXRgIGNvbXBvbmVudCByZW5kZXJzIGFuIGlucHV0IGZpZWxkIHdoZXJlIGEgdXNlciBjYW4gc2VsZWN0IGEgdGltZS4gQ29tbW9ubHkgdXNlZCB3aXRoaW4gdGhlIGBGb3JtYCBjb21wb25lbnQuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy90aW1lLWlucHV0KVxuICpcbiAqIEBleHBlcmltZW50YWwgVGhpcyBjb21wb25lbnQgaXMgZXhwZXJpbWVudGFsLiBBdm9pZCB1c2luZyBpdCBpbiBwcm9kdWN0aW9uIGR1ZSB0byBwb3RlbnRpYWwgYnJlYWtpbmcgY2hhbmdlcy4gWW91ciBmZWVkYmFjayBpcyB2YWx1YWJsZSBmb3IgaW1wcm92ZW1lbnRzLiBTdGF5IHR1bmVkIGZvciB1cGRhdGVzLlxuICovXG5leHBvcnQgY29uc3QgRXhwZXJpbWVudGFsVGltZUlucHV0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnRXhwZXJpbWVudGFsVGltZUlucHV0Jyk7XG4vKipcbiAqIFRoZSBgVG9nZ2xlYCBjb21wb25lbnQgcmVuZGVycyBhIGJvb2xlYW4gdG9nZ2xlIHN3aXRjaCB0aGF0IGNhbiBiZSBjb25maWd1cmVkIHdpdGggc2l6aW5nLCBsYWJlbCBwb3NpdGlvbiwgcmVhZC1vbmx5LCBhbmQgbW9yZS5cbiAqXG4gKiAqKkxpbmtzOioqXG4gKlxuICogLSBbRG9jc10oaHR0cHM6Ly9kZXZlbG9wZXJzLmh1YnNwb3QuY29tL2RvY3MvYXBwcy9kZXZlbG9wZXItcGxhdGZvcm0vYWRkLWZlYXR1cmVzL3VpLWV4dGVuc2lvbnMvdWktY29tcG9uZW50cy9zdGFuZGFyZC1jb21wb25lbnRzL3RvZ2dsZSlcbiAqL1xuZXhwb3J0IGNvbnN0IFRvZ2dsZSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1RvZ2dsZScpO1xuLyoqXG4gKiBUaGUgYFRvZ2dsZWAgY29tcG9uZW50IHJlbmRlcnMgYSBib29sZWFuIHRvZ2dsZSBzd2l0Y2ggdGhhdCBjYW4gYmUgY29uZmlndXJlZCB3aXRoIHNpemluZywgbGFiZWwgcG9zaXRpb24sIHJlYWQtb25seSwgYW5kIG1vcmUuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3NdKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy90b2dnbGUpXG4gKlxuICogQGV4cGVyaW1lbnRhbCBUaGlzIGNvbXBvbmVudCBpcyBleHBlcmltZW50YWwuIEF2b2lkIHVzaW5nIGl0IGluIHByb2R1Y3Rpb24gZHVlIHRvIHBvdGVudGlhbCBicmVha2luZyBjaGFuZ2VzLiBZb3VyIGZlZWRiYWNrIGlzIHZhbHVhYmxlIGZvciBpbXByb3ZlbWVudHMuIFN0YXkgdHVuZWQgZm9yIHVwZGF0ZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBFeHBlcmltZW50YWxUb2dnbGUgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdFeHBlcmltZW50YWxUb2dnbGUnKTtcbi8qKlxuICogVGhlIGBUb2dnbGVHcm91cGAgY29tcG9uZW50IHJlbmRlcnMgYSBsaXN0IG9mIHNlbGVjdGFibGUgb3B0aW9ucywgZWl0aGVyIGluIHJhZGlvIGJ1dHRvbiBvciBjaGVja2JveCBmb3JtLlxuICpcbiAqICoqTGlua3M6KipcbiAqXG4gKiAtIFtEb2NzXShodHRwczovL2RldmVsb3BlcnMuaHVic3BvdC5jb20vZG9jcy9hcHBzL2RldmVsb3Blci1wbGF0Zm9ybS9hZGQtZmVhdHVyZXMvdWktZXh0ZW5zaW9ucy91aS1jb21wb25lbnRzL3N0YW5kYXJkLWNvbXBvbmVudHMvdG9nZ2xlLWdyb3VwKVxuICovXG5leHBvcnQgY29uc3QgVG9nZ2xlR3JvdXAgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdUb2dnbGVHcm91cCcpO1xuLyoqXG4gKiBUaGUgYFRvb2x0aXBgIGNvbXBvbmVudCByZW5kZXJzIGEgdG9vbHRpcCBmb3IgYSBjb21wb25lbnQuXG4gKlxuICogKipMaW5rczoqKlxuICpcbiAqIC0gW0RvY3VtZW50YXRpb25dKGh0dHBzOi8vZGV2ZWxvcGVycy5odWJzcG90LmNvbS9kb2NzL2FwcHMvZGV2ZWxvcGVyLXBsYXRmb3JtL2FkZC1mZWF0dXJlcy91aS1leHRlbnNpb25zL3VpLWNvbXBvbmVudHMvc3RhbmRhcmQtY29tcG9uZW50cy90b29sdGlwKVxuICovXG5leHBvcnQgY29uc3QgVG9vbHRpcCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1Rvb2x0aXAnKTtcbiIsImltcG9ydCB7IF9faHViU3BvdENvbXBvbmVudFJlZ2lzdHJ5IH0gZnJvbSAnLi9jb21wb25lbnRSZWdpc3RyeS5zeW5jZWQuanMnO1xuZXhwb3J0IHsgX19odWJTcG90Q29tcG9uZW50UmVnaXN0cnkgfTtcbmNvbnN0IHsgY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCB9ID0gX19odWJTcG90Q29tcG9uZW50UmVnaXN0cnk7XG4vLyBIYW5kLXdyaXR0ZW4gcmVnaXN0cmF0aW9ucyBmb3IgdGhlIGNvbXBvbmVudHMgdGhhdCBhcmUgbm90IGNvLWxvY2F0ZWQuIEV2ZXJ5IG90aGVyXG4vLyBjb21wb25lbnQgaXMgcmVnaXN0ZXJlZCBieSBfX2dlbmVyYXRlZF9fL3JlbW90ZUNvbXBvbmVudHMuZ2VuZXJhdGVkLnRzeCwgZ2VuZXJhdGVkIGZyb21cbi8vIGl0cyBmaWxlcyB1bmRlciBjb21wb25lbnRzLyAoc2VlXG4vLyBwYWNrYWdlcy1odWJzcG90L2RvY3MvY29tcG9uZW50LWRldmVsb3BtZW50L2NvbG9jYXRlZC1jb21wb25lbnQtZmlsZXMtcGxheWJvb2subWQpLCBhbmRcbi8vIHJlLWV4cG9ydGVkIGF0IHRoZSBib3R0b20gb2YgdGhpcyBmaWxlLiBXaGF0IHN0YXlzIGhlcmUsIGFuZCB3aHk6XG4vL1xuLy8gLSBUZXh0YXJlYTogYSBkZXByZWNhdGVkIGFsaWFzIG9mIFRleHRBcmVhIHRoYXQgaXMgc3RpbGwgZXhwb3J0ZWQsIHNvIGl0IGtlZXBzIGl0cyBvd25cbi8vICAgcmVnaXN0ZXJlZCBuYW1lLlxuLy8gLSBDcm0qOiBpbXBsZW1lbnRlZCBieSB0aGUgQ1JNIGhvc3QgYXBwcyBhbmQgcGFzc2VkIHRvIHRoZSByZW5kZXJlciBhcyBjdXN0b21Db21wb25lbnRzLFxuLy8gICBzbyB0aGlzIHBhY2thZ2UgaGFzIG5vIGltcGxlbWVudGF0aW9uIHRvIGNvLWxvY2F0ZSB0aGVtIHdpdGguXG4vLyAtIEhlYWRlckFjdGlvbnMsIFByaW1hcnlIZWFkZXJBY3Rpb25CdXR0b24gYW5kIFNlY29uZGFyeUhlYWRlckFjdGlvbkJ1dHRvbjogZGVwcmVjYXRlZCBpblxuLy8gICBmYXZvciBvZiBQYWdlSGVhZGVyIGFuZCBpdHMgc3ViLWNvbXBvbmVudHMsIHNvIHRoZXkgYXJlIG5vdCBtaWdyYXRlZC5cbi8vXG4vLyBBIG5ldyBjb21wb25lbnQgYmVsb25ncyBpbiBjb21wb25lbnRzLywgbm90IGhlcmUuXG4vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy9cbi8vIFNUQU5EQVJEIENPTVBPTkVOVFNcbi8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vL1xuLy8gVGV4dGFyZWEgd2FzIGNoYW5nZWQgdG8gVGV4dEFyZWFcbi8vIEV4cG9ydGluZyBib3RoIGZvciBiYWNrd2FyZHMgY29tcGF0XG4vKiogQGRlcHJlY2F0ZWQgdXNlIFRleHRBcmVhIGluc3RlYWQuIFdpdGggYSBjYXBpdGFsIEEuKi9cbmV4cG9ydCBjb25zdCBUZXh0YXJlYSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ1RleHRhcmVhJyk7XG4vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vL1xuLy8gQ1JNIENPTVBPTkVOVFNcbi8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vXG5leHBvcnQgY29uc3QgQ3JtUHJvcGVydHlMaXN0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQ3JtUHJvcGVydHlMaXN0Jyk7XG5leHBvcnQgY29uc3QgQ3JtQXNzb2NpYXRpb25UYWJsZSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0NybUFzc29jaWF0aW9uVGFibGUnKTtcbmV4cG9ydCBjb25zdCBDcm1EYXRhSGlnaGxpZ2h0ID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQ3JtRGF0YUhpZ2hsaWdodCcpO1xuZXhwb3J0IGNvbnN0IENybVJlcG9ydCA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0NybVJlcG9ydCcpO1xuZXhwb3J0IGNvbnN0IENybUFzc29jaWF0aW9uUGl2b3QgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdDcm1Bc3NvY2lhdGlvblBpdm90Jyk7XG5leHBvcnQgY29uc3QgQ3JtQXNzb2NpYXRpb25Qcm9wZXJ0eUxpc3QgPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdDcm1Bc3NvY2lhdGlvblByb3BlcnR5TGlzdCcpO1xuZXhwb3J0IGNvbnN0IENybUFzc29jaWF0aW9uU3RhZ2VUcmFja2VyID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQ3JtQXNzb2NpYXRpb25TdGFnZVRyYWNrZXInKTtcbmV4cG9ydCBjb25zdCBDcm1TaW1wbGVEZWFkbGluZSA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0NybVNpbXBsZURlYWRsaW5lJyk7XG5leHBvcnQgY29uc3QgQ3JtU3RhZ2VUcmFja2VyID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQ3JtU3RhZ2VUcmFja2VyJyk7XG5leHBvcnQgY29uc3QgQ3JtU3RhdGlzdGljcyA9IGNyZWF0ZUFuZFJlZ2lzdGVyUmVtb3RlUmVhY3RDb21wb25lbnQoJ0NybVN0YXRpc3RpY3MnKTtcbmV4cG9ydCBjb25zdCBDcm1BY3Rpb25CdXR0b24gPSBjcmVhdGVBbmRSZWdpc3RlclJlbW90ZVJlYWN0Q29tcG9uZW50KCdDcm1BY3Rpb25CdXR0b24nKTtcbmV4cG9ydCBjb25zdCBDcm1BY3Rpb25MaW5rID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQ3JtQWN0aW9uTGluaycpO1xuZXhwb3J0IGNvbnN0IENybUNhcmRBY3Rpb25zID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnQ3JtQ2FyZEFjdGlvbnMnKTtcbi8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vXG4vLyBBUFAgSE9NRSBDT01QT05FTlRTXG4vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vL1xuLyoqXG4gKiBUaGUgYEhlYWRlckFjdGlvbnNgIGNvbXBvbmVudCByZW5kZXJzIGEgY29udGFpbmVyIGZvciBhY3Rpb24gYnV0dG9ucyBpbiB0aGUgYXBwIGhvbWUgaGVhZGVyLiBJdCBhY2NlcHRzIGBQcmltYXJ5SGVhZGVyQWN0aW9uQnV0dG9uYCBhbmQgYFNlY29uZGFyeUhlYWRlckFjdGlvbkJ1dHRvbmAgYXMgY2hpbGRyZW4uXG4gKlxuICogQGRlcHJlY2F0ZWQgVXNlIGBQYWdlSGVhZGVyYCBmcm9tIGBAaHVic3BvdC91aS1leHRlbnNpb25zL3BhZ2VzYCBpbnN0ZWFkLCB3aXRoIGBQYWdlSGVhZGVyLlByaW1hcnlBY3Rpb25gIGFuZCBgUGFnZUhlYWRlci5TZWNvbmRhcnlBY3Rpb25zYCBhcyBpdHMgY2hpbGRyZW4uXG4gKi9cbmV4cG9ydCBjb25zdCBIZWFkZXJBY3Rpb25zID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnSGVhZGVyQWN0aW9ucycpO1xuLyoqXG4gKiBUaGUgYFByaW1hcnlIZWFkZXJBY3Rpb25CdXR0b25gIGNvbXBvbmVudCByZW5kZXJzIGEgcHJpbWFyeSBhY3Rpb24gYnV0dG9uIGluIHRoZSBhcHAgaG9tZSBoZWFkZXIuIFRoaXMgYnV0dG9uIGlzIHN0eWxlZCBhcyB0aGUgbWFpbiBjYWxsLXRvLWFjdGlvbiBhbmQgb25seSBvbmUgc2hvdWxkIGJlIHVzZWQgcGVyIGBIZWFkZXJBY3Rpb25zYCBjb250YWluZXIuXG4gKlxuICogQGRlcHJlY2F0ZWQgVXNlIGBQYWdlSGVhZGVyLlByaW1hcnlBY3Rpb25gIGZyb20gYEBodWJzcG90L3VpLWV4dGVuc2lvbnMvcGFnZXNgIGluc3RlYWQsIHdpdGggYSBgUGFnZUhlYWRlci5MaW5rYCBhcyBpdHMgY2hpbGQuXG4gKi9cbmV4cG9ydCBjb25zdCBQcmltYXJ5SGVhZGVyQWN0aW9uQnV0dG9uID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnUHJpbWFyeUhlYWRlckFjdGlvbkJ1dHRvbicsIHtcbiAgICBmcmFnbWVudFByb3BzOiBbJ292ZXJsYXknXSxcbn0pO1xuLyoqXG4gKiBUaGUgYFNlY29uZGFyeUhlYWRlckFjdGlvbkJ1dHRvbmAgY29tcG9uZW50IHJlbmRlcnMgYSBzZWNvbmRhcnkgYWN0aW9uIGJ1dHRvbiBpbiB0aGUgYXBwIGhvbWUgaGVhZGVyLiBNdWx0aXBsZSBzZWNvbmRhcnkgYWN0aW9ucyBjYW4gYmUgdXNlZCBhbmQgdGhleSB3aWxsIGJlIGdyb3VwZWQgYXBwcm9wcmlhdGVseSBpbiB0aGUgaGVhZGVyLlxuICpcbiAqIEBkZXByZWNhdGVkIFVzZSBgUGFnZUhlYWRlci5TZWNvbmRhcnlBY3Rpb25zYCBmcm9tIGBAaHVic3BvdC91aS1leHRlbnNpb25zL3BhZ2VzYCBpbnN0ZWFkLCB3aXRoIGEgYFBhZ2VIZWFkZXIuTGlua2AgZm9yIGVhY2ggYWN0aW9uLlxuICovXG5leHBvcnQgY29uc3QgU2Vjb25kYXJ5SGVhZGVyQWN0aW9uQnV0dG9uID0gY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCgnU2Vjb25kYXJ5SGVhZGVyQWN0aW9uQnV0dG9uJywge1xuICAgIGZyYWdtZW50UHJvcHM6IFsnb3ZlcmxheSddLFxufSk7XG4vLyBSZS1leHBvcnQgY29tcG9uZW50cyB0aGF0IGhhdmUgbWlncmF0ZWQgdG8gdGhlIGNvLWxvY2F0ZWQgZmlsZXMgcGF0dGVybiAoUGhhc2UgM2IpLCBzb1xuLy8gZXhpc3RpbmcgaW1wb3J0cyBmcm9tIHRoaXMgZmlsZSAoZS5nLiBgQWxlcnRgLCBgQnV0dG9uYCwgYExvYWRpbmdCdXR0b25gKSBrZWVwIHdvcmtpbmcuXG5leHBvcnQgKiBmcm9tICcuL19fZ2VuZXJhdGVkX18vcmVtb3RlQ29tcG9uZW50cy5nZW5lcmF0ZWQuc3luY2VkLmpzJztcbiIsImltcG9ydCB7IHVzZUNhbGxiYWNrLCB1c2VFZmZlY3QsIHVzZVJlZiB9IGZyb20gJ3JlYWN0JztcbmZ1bmN0aW9uIG5vcm1hbGl6ZUVycm9yKGVyciwgZGVmYXVsdE1lc3NhZ2UpIHtcbiAgICByZXR1cm4gZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIgOiBuZXcgRXJyb3IoZGVmYXVsdE1lc3NhZ2UpO1xufVxuLyoqXG4gKiBTaGFyZWQgZmV0Y2gvcmVmZXRjaC9jbGVhbnVwL2Fib3J0IGxpZmVjeWNsZSBmb3IgZGF0YSBob29rcy5cbiAqXG4gKiBNYW5hZ2VzOlxuICogLSBJbml0aWFsIGZldGNoIG9uIG1vdW50IGFuZCB3aGVuIGRlcHMgY2hhbmdlXG4gKiAtIENhbmNlbGxhdGlvbiBvZiBpbi1mbGlnaHQgZmV0Y2hlcyBvbiB1bm1vdW50IG9yIGRlcHMgY2hhbmdlXG4gKiAtIFJlZmV0Y2ggd2l0aCBhYm9ydCBzaWduYWwgYW5kIGNsZWFudXAgdHJhY2tpbmdcbiAqIC0gRXJyb3Igbm9ybWFsaXphdGlvblxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlRmV0Y2hMaWZlY3ljbGUoeyBmZXRjaEZuLCBjYWxsYmFja3MsIGRlcHMsIGRlZmF1bHRFcnJvck1lc3NhZ2UgPSAnQW4gZXJyb3Igb2NjdXJyZWQnLCB9KSB7XG4gICAgLy8gU3RvcmUgbGF0ZXN0IHZlcnNpb25zIGluIHJlZnMgdG8gYXZvaWQgc3RhbGUgY2xvc3VyZXMgaW4gcmVmZXRjaFxuICAgIGNvbnN0IGZldGNoRm5SZWYgPSB1c2VSZWYoZmV0Y2hGbik7XG4gICAgZmV0Y2hGblJlZi5jdXJyZW50ID0gZmV0Y2hGbjtcbiAgICBjb25zdCBjYWxsYmFja3NSZWYgPSB1c2VSZWYoY2FsbGJhY2tzKTtcbiAgICBjYWxsYmFja3NSZWYuY3VycmVudCA9IGNhbGxiYWNrcztcbiAgICBjb25zdCBkZWZhdWx0RXJyb3JNZXNzYWdlUmVmID0gdXNlUmVmKGRlZmF1bHRFcnJvck1lc3NhZ2UpO1xuICAgIGRlZmF1bHRFcnJvck1lc3NhZ2VSZWYuY3VycmVudCA9IGRlZmF1bHRFcnJvck1lc3NhZ2U7XG4gICAgLy8gVHJhY2sgaW4tZmxpZ2h0IHJlZmV0Y2ggdG8gc3VwcG9ydCBjYW5jZWxsYXRpb25cbiAgICBjb25zdCByZWZldGNoQWJvcnRSZWYgPSB1c2VSZWYobnVsbCk7XG4gICAgLy8gVHJhY2sgcmVmZXRjaCBjbGVhbnVwIGZ1bmN0aW9uIHRvIHByZXZlbnQgbWVtb3J5IGxlYWtzXG4gICAgY29uc3QgcmVmZXRjaENsZWFudXBSZWYgPSB1c2VSZWYobnVsbCk7XG4gICAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICAgICAgbGV0IGNhbmNlbGxlZCA9IGZhbHNlO1xuICAgICAgICBsZXQgY2xlYW51cCA9IG51bGw7XG4gICAgICAgIGNvbnN0IHNpZ25hbCA9IHsgY2FuY2VsbGVkOiBmYWxzZSwgaXNSZWZldGNoOiBmYWxzZSB9O1xuICAgICAgICBjb25zdCBmZXRjaERhdGEgPSBhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBjb250ZXh0ID0geyBpc1JlZmV0Y2g6IGZhbHNlIH07XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNhbGxiYWNrc1JlZi5jdXJyZW50Lm9uU3RhcnQoY29udGV4dCk7XG4gICAgICAgICAgICAgICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgZmV0Y2hGblJlZi5jdXJyZW50KHNpZ25hbCk7XG4gICAgICAgICAgICAgICAgaWYgKCFjYW5jZWxsZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2tzUmVmLmN1cnJlbnQub25TdWNjZXNzKHJlc3VsdC5kYXRhLCBjb250ZXh0KTtcbiAgICAgICAgICAgICAgICAgICAgY2xlYW51cCA9IHJlc3VsdC5jbGVhbnVwID8/IG51bGw7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgIGlmICghY2FuY2VsbGVkKSB7XG4gICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrc1JlZi5jdXJyZW50Lm9uRXJyb3Iobm9ybWFsaXplRXJyb3IoZXJyLCBkZWZhdWx0RXJyb3JNZXNzYWdlUmVmLmN1cnJlbnQpLCBjb250ZXh0KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgICAgIGZldGNoRGF0YSgpO1xuICAgICAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgICAgICAgY2FuY2VsbGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHNpZ25hbC5jYW5jZWxsZWQgPSB0cnVlO1xuICAgICAgICAgICAgLy8gQ2FsbCBjbGVhbnVwIGZ1bmN0aW9uIHRvIHJlbGVhc2UgcmVzb3VyY2VzXG4gICAgICAgICAgICBpZiAoY2xlYW51cCkge1xuICAgICAgICAgICAgICAgIGNsZWFudXAoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIENsZWFuIHVwIGFueSBhY3RpdmUgcmVmZXRjaCBzdWJzY3JpcHRpb25cbiAgICAgICAgICAgIGlmIChyZWZldGNoQ2xlYW51cFJlZi5jdXJyZW50KSB7XG4gICAgICAgICAgICAgICAgcmVmZXRjaENsZWFudXBSZWYuY3VycmVudCgpO1xuICAgICAgICAgICAgICAgIHJlZmV0Y2hDbGVhbnVwUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgIH0sIGRlcHMpO1xuICAgIGNvbnN0IHJlZmV0Y2ggPSB1c2VDYWxsYmFjayhhc3luYyAoKSA9PiB7XG4gICAgICAgIC8vIENhbmNlbCBhbnkgaW4tZmxpZ2h0IHJlZmV0Y2hcbiAgICAgICAgaWYgKHJlZmV0Y2hBYm9ydFJlZi5jdXJyZW50KSB7XG4gICAgICAgICAgICByZWZldGNoQWJvcnRSZWYuY3VycmVudC5jYW5jZWxsZWQgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIC8vIENsZWFuIHVwIG9sZCByZWZldGNoIHN1YnNjcmlwdGlvbiB0byBwcmV2ZW50IG1lbW9yeSBsZWFrc1xuICAgICAgICBpZiAocmVmZXRjaENsZWFudXBSZWYuY3VycmVudCkge1xuICAgICAgICAgICAgcmVmZXRjaENsZWFudXBSZWYuY3VycmVudCgpO1xuICAgICAgICAgICAgcmVmZXRjaENsZWFudXBSZWYuY3VycmVudCA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgLy8gQ3JlYXRlIG5ldyBhYm9ydCBzaWduYWwgZm9yIHRoaXMgcmVmZXRjaFxuICAgICAgICBjb25zdCBhYm9ydFNpZ25hbCA9IHsgY2FuY2VsbGVkOiBmYWxzZSwgaXNSZWZldGNoOiB0cnVlIH07XG4gICAgICAgIHJlZmV0Y2hBYm9ydFJlZi5jdXJyZW50ID0gYWJvcnRTaWduYWw7XG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSB7IGlzUmVmZXRjaDogdHJ1ZSB9O1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgY2FsbGJhY2tzUmVmLmN1cnJlbnQub25TdGFydChjb250ZXh0KTtcbiAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGZldGNoRm5SZWYuY3VycmVudChhYm9ydFNpZ25hbCk7XG4gICAgICAgICAgICBpZiAoIWFib3J0U2lnbmFsLmNhbmNlbGxlZCkge1xuICAgICAgICAgICAgICAgIGNhbGxiYWNrc1JlZi5jdXJyZW50Lm9uU3VjY2VzcyhyZXN1bHQuZGF0YSwgY29udGV4dCk7XG4gICAgICAgICAgICAgICAgLy8gU3RvcmUgY2xlYW51cCBmb3IgbmV4dCByZWZldGNoIG9yIHVubW91bnRcbiAgICAgICAgICAgICAgICByZWZldGNoQ2xlYW51cFJlZi5jdXJyZW50ID0gcmVzdWx0LmNsZWFudXAgPz8gbnVsbDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgIC8vIElmIGNhbmNlbGxlZCwgY2xlYW4gdXAgaW1tZWRpYXRlbHlcbiAgICAgICAgICAgICAgICBpZiAocmVzdWx0LmNsZWFudXApIHtcbiAgICAgICAgICAgICAgICAgICAgcmVzdWx0LmNsZWFudXAoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgaWYgKCFhYm9ydFNpZ25hbC5jYW5jZWxsZWQpIHtcbiAgICAgICAgICAgICAgICBjYWxsYmFja3NSZWYuY3VycmVudC5vbkVycm9yKG5vcm1hbGl6ZUVycm9yKGVyciwgZGVmYXVsdEVycm9yTWVzc2FnZVJlZi5jdXJyZW50KSwgY29udGV4dCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgZmluYWxseSB7XG4gICAgICAgICAgICAvLyBDbGVhciB0aGUgYWJvcnQgcmVmIGlmIHRoaXMgaXMgc3RpbGwgdGhlIGN1cnJlbnQgcmVmZXRjaFxuICAgICAgICAgICAgaWYgKHJlZmV0Y2hBYm9ydFJlZi5jdXJyZW50ID09PSBhYm9ydFNpZ25hbCkge1xuICAgICAgICAgICAgICAgIHJlZmV0Y2hBYm9ydFJlZi5jdXJyZW50ID0gbnVsbDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0sIFtdKTtcbiAgICByZXR1cm4geyByZWZldGNoIH07XG59XG4iLCJleHBvcnQgY29uc3QgREVGQVVMVF9QQUdFX1NJWkUgPSAxMDtcbi8qKlxuICogQ2FsY3VsYXRlIHBhZ2luYXRpb24gZmxhZ3MgYmFzZWQgb24gY3VycmVudCBwYWdlIGFuZCBBUEkgaGFzTW9yZSBmbGFnXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVQYWdpbmF0aW9uRmxhZ3MoY3VycmVudFBhZ2UsIGhhc01vcmUpIHtcbiAgICByZXR1cm4ge1xuICAgICAgICBoYXNOZXh0UGFnZTogaGFzTW9yZSxcbiAgICAgICAgaGFzUHJldmlvdXNQYWdlOiBjdXJyZW50UGFnZSA+IDEsXG4gICAgfTtcbn1cbiIsImltcG9ydCB7IHVzZUNhbGxiYWNrLCB1c2VSZWR1Y2VyLCB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUZldGNoTGlmZWN5Y2xlIH0gZnJvbSAnLi4vaG9va3MvdXRpbHMvdXNlRmV0Y2hMaWZlY3ljbGUuanMnO1xuaW1wb3J0IHsgY2FsY3VsYXRlUGFnaW5hdGlvbkZsYWdzLCBERUZBVUxUX1BBR0VfU0laRSwgfSBmcm9tICcuLi91dGlscy9wYWdpbmF0aW9uLmpzJztcbmltcG9ydCB7IGNyZWF0ZU1vY2tBd2FyZUhvb2ssIHVzZVN0YWJsZVZhbHVlIH0gZnJvbSAnLi9ob29rLXV0aWxzLmpzJztcbmZ1bmN0aW9uIGlzUGVuZGluZyhzdGF0ZSkge1xuICAgIHJldHVybiBzdGF0ZS5pc0xvYWRpbmcgfHwgc3RhdGUubmV4dEN1cnNvciA9PT0gdW5kZWZpbmVkO1xufVxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVBhZ2luYXRlZEhvb2sob3B0aW9ucykge1xuICAgIGNvbnN0IHsgaG9va05hbWUsIGZldGNoRm4sIGV4dHJhY3RQYWdlLCBkZWZhdWx0T3B0aW9ucywgZGVmYXVsdEVycm9yTWVzc2FnZSwgaW5pdGlhbFRvdGFsLCB9ID0gb3B0aW9ucztcbiAgICBmdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGUoKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICByZXN1bHRzOiBbXSxcbiAgICAgICAgICAgIHRvdGFsOiBpbml0aWFsVG90YWwsXG4gICAgICAgICAgICBlcnJvcjogbnVsbCxcbiAgICAgICAgICAgIGlzTG9hZGluZzogdHJ1ZSxcbiAgICAgICAgICAgIGlzUmVmZXRjaGluZzogZmFsc2UsXG4gICAgICAgICAgICBjdXJyZW50UGFnZTogMSxcbiAgICAgICAgICAgIGhhc01vcmU6IGZhbHNlLFxuICAgICAgICAgICAgY3VycmVudEN1cnNvcjogdW5kZWZpbmVkLFxuICAgICAgICAgICAgbmV4dEN1cnNvcjogdW5kZWZpbmVkLFxuICAgICAgICAgICAgY3Vyc29ySGlzdG9yeTogW10sXG4gICAgICAgIH07XG4gICAgfVxuICAgIGZ1bmN0aW9uIHBhZ2luYXRlZFJlZHVjZXIoc3RhdGUsIGFjdGlvbikge1xuICAgICAgICBzd2l0Y2ggKGFjdGlvbi50eXBlKSB7XG4gICAgICAgICAgICBjYXNlICdGRVRDSF9TVEFSVCc6XG4gICAgICAgICAgICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGlzTG9hZGluZzogdHJ1ZSwgZXJyb3I6IG51bGwgfTtcbiAgICAgICAgICAgIGNhc2UgJ0ZFVENIX1NVQ0NFU1MnOlxuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnN0YXRlLFxuICAgICAgICAgICAgICAgICAgICBpc0xvYWRpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICBlcnJvcjogbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgcmVzdWx0czogYWN0aW9uLnBheWxvYWQucmVzdWx0cyxcbiAgICAgICAgICAgICAgICAgICAgaGFzTW9yZTogYWN0aW9uLnBheWxvYWQuaGFzTW9yZSxcbiAgICAgICAgICAgICAgICAgICAgbmV4dEN1cnNvcjogYWN0aW9uLnBheWxvYWQubmV4dEN1cnNvcixcbiAgICAgICAgICAgICAgICAgICAgdG90YWw6IGFjdGlvbi5wYXlsb2FkLnRvdGFsID8/IHN0YXRlLnRvdGFsLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICBjYXNlICdGRVRDSF9FUlJPUic6XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgICAgICAgICAgICAgIGlzTG9hZGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgIGVycm9yOiBhY3Rpb24ucGF5bG9hZCxcbiAgICAgICAgICAgICAgICAgICAgcmVzdWx0czogW10sXG4gICAgICAgICAgICAgICAgICAgIHRvdGFsOiBpbml0aWFsVG90YWwsXG4gICAgICAgICAgICAgICAgICAgIGhhc01vcmU6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICBjdXJyZW50Q3Vyc29yOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgICAgIG5leHRDdXJzb3I6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgY2FzZSAnTkVYVF9QQUdFJzpcbiAgICAgICAgICAgICAgICBpZiAoaXNQZW5kaW5nKHN0YXRlKSkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc3RhdGU7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnN0YXRlLFxuICAgICAgICAgICAgICAgICAgICBjdXJyZW50UGFnZTogc3RhdGUuY3VycmVudFBhZ2UgKyAxLFxuICAgICAgICAgICAgICAgICAgICBjdXJzb3JIaXN0b3J5OiBzdGF0ZS5jdXJyZW50Q3Vyc29yICE9PSB1bmRlZmluZWRcbiAgICAgICAgICAgICAgICAgICAgICAgID8gWy4uLnN0YXRlLmN1cnNvckhpc3RvcnksIHN0YXRlLmN1cnJlbnRDdXJzb3JdXG4gICAgICAgICAgICAgICAgICAgICAgICA6IHN0YXRlLmN1cnNvckhpc3RvcnksXG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRDdXJzb3I6IHN0YXRlLm5leHRDdXJzb3IsXG4gICAgICAgICAgICAgICAgICAgIG5leHRDdXJzb3I6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgY2FzZSAnUFJFVklPVVNfUEFHRSc6IHtcbiAgICAgICAgICAgICAgICBjb25zdCBuZXdIaXN0b3J5ID0gWy4uLnN0YXRlLmN1cnNvckhpc3RvcnldO1xuICAgICAgICAgICAgICAgIGNvbnN0IHByZXZpb3VzQ3Vyc29yID0gbmV3SGlzdG9yeS5wb3AoKTtcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudFBhZ2U6IE1hdGgubWF4KDEsIHN0YXRlLmN1cnJlbnRQYWdlIC0gMSksXG4gICAgICAgICAgICAgICAgICAgIGN1cnNvckhpc3Rvcnk6IG5ld0hpc3RvcnksXG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRDdXJzb3I6IHByZXZpb3VzQ3Vyc29yLFxuICAgICAgICAgICAgICAgICAgICBuZXh0Q3Vyc29yOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgJ1JFU0VUJzpcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudFBhZ2U6IDEsXG4gICAgICAgICAgICAgICAgICAgIHJlc3VsdHM6IFtdLFxuICAgICAgICAgICAgICAgICAgICB0b3RhbDogaW5pdGlhbFRvdGFsLFxuICAgICAgICAgICAgICAgICAgICBpc0xvYWRpbmc6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIGhhc01vcmU6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICBlcnJvcjogbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudEN1cnNvcjogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgICAgICBuZXh0Q3Vyc29yOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgICAgIGN1cnNvckhpc3Rvcnk6IFtdLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICBjYXNlICdSRUZFVENIX1NUQVJUJzpcbiAgICAgICAgICAgICAgICByZXR1cm4geyAuLi5zdGF0ZSwgaXNSZWZldGNoaW5nOiB0cnVlLCBlcnJvcjogbnVsbCB9O1xuICAgICAgICAgICAgY2FzZSAnUkVGRVRDSF9TVUNDRVNTJzpcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgICAgICAgICAgICAgaXNSZWZldGNoaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgZXJyb3I6IG51bGwsXG4gICAgICAgICAgICAgICAgICAgIHJlc3VsdHM6IGFjdGlvbi5wYXlsb2FkLnJlc3VsdHMsXG4gICAgICAgICAgICAgICAgICAgIGhhc01vcmU6IGFjdGlvbi5wYXlsb2FkLmhhc01vcmUsXG4gICAgICAgICAgICAgICAgICAgIG5leHRDdXJzb3I6IGFjdGlvbi5wYXlsb2FkLm5leHRDdXJzb3IsXG4gICAgICAgICAgICAgICAgICAgIHRvdGFsOiBhY3Rpb24ucGF5bG9hZC50b3RhbCA/PyBzdGF0ZS50b3RhbCxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgY2FzZSAnUkVGRVRDSF9FUlJPUic6XG4gICAgICAgICAgICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGlzUmVmZXRjaGluZzogZmFsc2UsIGVycm9yOiBhY3Rpb24ucGF5bG9hZCB9O1xuICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgICAgICByZXR1cm4gc3RhdGU7XG4gICAgICAgIH1cbiAgICB9XG4gICAgZnVuY3Rpb24gdXNlUGFnaW5hdGVkSG9va0ludGVybmFsKGNvbmZpZywgaG9va09wdGlvbnMgPSBkZWZhdWx0T3B0aW9ucykge1xuICAgICAgICBjb25zdCBwYWdlU2l6ZSA9IGNvbmZpZz8ucGFnZUxlbmd0aCA/PyBERUZBVUxUX1BBR0VfU0laRTtcbiAgICAgICAgY29uc3QgW3N0YXRlLCBkaXNwYXRjaF0gPSB1c2VSZWR1Y2VyKHBhZ2luYXRlZFJlZHVjZXIsIHVuZGVmaW5lZCwgY3JlYXRlSW5pdGlhbFN0YXRlKTtcbiAgICAgICAgY29uc3Qgc3RhYmxlQ29uZmlnID0gdXNlU3RhYmxlVmFsdWUoY29uZmlnKTtcbiAgICAgICAgY29uc3Qgc3RhYmxlT3B0aW9ucyA9IHVzZVN0YWJsZVZhbHVlKGhvb2tPcHRpb25zKTtcbiAgICAgICAgY29uc3QgW3ByZXZDb25maWcsIHNldFByZXZDb25maWddID0gdXNlU3RhdGUoc3RhYmxlQ29uZmlnKTtcbiAgICAgICAgaWYgKHByZXZDb25maWcgIT09IHN0YWJsZUNvbmZpZykge1xuICAgICAgICAgICAgc2V0UHJldkNvbmZpZyhzdGFibGVDb25maWcpO1xuICAgICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiAnUkVTRVQnIH0pO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG5leHRQYWdlID0gdXNlQ2FsbGJhY2soKCkgPT4ge1xuICAgICAgICAgICAgaWYgKGNhbGN1bGF0ZVBhZ2luYXRpb25GbGFncyhzdGF0ZS5jdXJyZW50UGFnZSwgc3RhdGUuaGFzTW9yZSlcbiAgICAgICAgICAgICAgICAuaGFzTmV4dFBhZ2UgJiZcbiAgICAgICAgICAgICAgICAhaXNQZW5kaW5nKHN0YXRlKSkge1xuICAgICAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ05FWFRfUEFHRScgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sIFtzdGF0ZS5jdXJyZW50UGFnZSwgc3RhdGUuaGFzTW9yZSwgc3RhdGUuaXNMb2FkaW5nLCBzdGF0ZS5uZXh0Q3Vyc29yXSk7XG4gICAgICAgIGNvbnN0IHByZXZpb3VzUGFnZSA9IHVzZUNhbGxiYWNrKCgpID0+IHtcbiAgICAgICAgICAgIGlmIChjYWxjdWxhdGVQYWdpbmF0aW9uRmxhZ3Moc3RhdGUuY3VycmVudFBhZ2UsIHN0YXRlLmhhc01vcmUpXG4gICAgICAgICAgICAgICAgLmhhc1ByZXZpb3VzUGFnZSkge1xuICAgICAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ1BSRVZJT1VTX1BBR0UnIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LCBbc3RhdGUuY3VycmVudFBhZ2UsIHN0YXRlLmhhc01vcmVdKTtcbiAgICAgICAgY29uc3QgcmVzZXQgPSB1c2VDYWxsYmFjaygoKSA9PiB7XG4gICAgICAgICAgICBpZiAoY2FsY3VsYXRlUGFnaW5hdGlvbkZsYWdzKHN0YXRlLmN1cnJlbnRQYWdlLCBzdGF0ZS5oYXNNb3JlKVxuICAgICAgICAgICAgICAgIC5oYXNQcmV2aW91c1BhZ2UpIHtcbiAgICAgICAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6ICdSRVNFVCcgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sIFtzdGF0ZS5jdXJyZW50UGFnZSwgc3RhdGUuaGFzTW9yZV0pO1xuICAgICAgICBjb25zdCB7IHJlZmV0Y2ggfSA9IHVzZUZldGNoTGlmZWN5Y2xlKHtcbiAgICAgICAgICAgIGZldGNoRm46ICgpID0+IGZldGNoRm4oc3RhYmxlQ29uZmlnLCBzdGFibGVPcHRpb25zLCBzdGF0ZS5jdXJyZW50Q3Vyc29yLCBwYWdlU2l6ZSksXG4gICAgICAgICAgICBjYWxsYmFja3M6IHtcbiAgICAgICAgICAgICAgICBvblN0YXJ0OiAoeyBpc1JlZmV0Y2ggfSkgPT4gZGlzcGF0Y2goeyB0eXBlOiBpc1JlZmV0Y2ggPyAnUkVGRVRDSF9TVEFSVCcgOiAnRkVUQ0hfU1RBUlQnIH0pLFxuICAgICAgICAgICAgICAgIG9uU3VjY2VzczogKGRhdGEsIHsgaXNSZWZldGNoIH0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcGFnZSA9IGV4dHJhY3RQYWdlKGRhdGEpO1xuICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlOiBpc1JlZmV0Y2ggPyAnUkVGRVRDSF9TVUNDRVNTJyA6ICdGRVRDSF9TVUNDRVNTJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHBheWxvYWQ6IHBhZ2UsXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgb25FcnJvcjogKGVycm9yLCB7IGlzUmVmZXRjaCB9KSA9PiBkaXNwYXRjaCh7XG4gICAgICAgICAgICAgICAgICAgIHR5cGU6IGlzUmVmZXRjaCA/ICdSRUZFVENIX0VSUk9SJyA6ICdGRVRDSF9FUlJPUicsXG4gICAgICAgICAgICAgICAgICAgIHBheWxvYWQ6IGVycm9yLFxuICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGRlcHM6IFtcbiAgICAgICAgICAgICAgICBzdGFibGVDb25maWcsXG4gICAgICAgICAgICAgICAgc3RhYmxlT3B0aW9ucyxcbiAgICAgICAgICAgICAgICBzdGF0ZS5jdXJyZW50UGFnZSxcbiAgICAgICAgICAgICAgICBzdGF0ZS5jdXJyZW50Q3Vyc29yLFxuICAgICAgICAgICAgICAgIHBhZ2VTaXplLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIGRlZmF1bHRFcnJvck1lc3NhZ2UsXG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBwYWdpbmF0aW9uRmxhZ3MgPSBjYWxjdWxhdGVQYWdpbmF0aW9uRmxhZ3Moc3RhdGUuY3VycmVudFBhZ2UsIHN0YXRlLmhhc01vcmUpO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcmVzdWx0czogc3RhdGUucmVzdWx0cyxcbiAgICAgICAgICAgIHRvdGFsOiBzdGF0ZS50b3RhbCxcbiAgICAgICAgICAgIGVycm9yOiBzdGF0ZS5lcnJvcixcbiAgICAgICAgICAgIGlzTG9hZGluZzogc3RhdGUuaXNMb2FkaW5nLFxuICAgICAgICAgICAgaXNSZWZldGNoaW5nOiBzdGF0ZS5pc1JlZmV0Y2hpbmcsXG4gICAgICAgICAgICByZWZldGNoLFxuICAgICAgICAgICAgcGFnaW5hdGlvbjoge1xuICAgICAgICAgICAgICAgIGhhc05leHRQYWdlOiBwYWdpbmF0aW9uRmxhZ3MuaGFzTmV4dFBhZ2UsXG4gICAgICAgICAgICAgICAgaGFzUHJldmlvdXNQYWdlOiBwYWdpbmF0aW9uRmxhZ3MuaGFzUHJldmlvdXNQYWdlLFxuICAgICAgICAgICAgICAgIGN1cnJlbnRQYWdlOiBzdGF0ZS5jdXJyZW50UGFnZSxcbiAgICAgICAgICAgICAgICBwYWdlU2l6ZSxcbiAgICAgICAgICAgICAgICBuZXh0UGFnZSxcbiAgICAgICAgICAgICAgICBwcmV2aW91c1BhZ2UsXG4gICAgICAgICAgICAgICAgcmVzZXQsXG4gICAgICAgICAgICB9LFxuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gaG9va05hbWVcbiAgICAgICAgPyBjcmVhdGVNb2NrQXdhcmVIb29rKGhvb2tOYW1lLCB1c2VQYWdpbmF0ZWRIb29rSW50ZXJuYWwpXG4gICAgICAgIDogdXNlUGFnaW5hdGVkSG9va0ludGVybmFsO1xufVxuIiwiaW1wb3J0IHsgZ2V0V29ya2VyR2xvYmFscyB9IGZyb20gJy4uLy4uL2ludGVybmFsL2dsb2JhbC11dGlscy5qcyc7XG5mdW5jdGlvbiBpc0NybVNlYXJjaFJlc3BvbnNlKGRhdGEpIHtcbiAgICBjb25zdCBkID0gZGF0YTtcbiAgICBpZiAoZCA9PT0gbnVsbCB8fFxuICAgICAgICB0eXBlb2YgZCAhPT0gJ29iamVjdCcgfHxcbiAgICAgICAgIUFycmF5LmlzQXJyYXkoZC5yZXN1bHRzKSB8fFxuICAgICAgICB0eXBlb2YgZC50b3RhbCAhPT0gJ251bWJlcicgfHxcbiAgICAgICAgdHlwZW9mIGQuaGFzTW9yZSAhPT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIGQucmVzdWx0cy5ldmVyeSgocmVzdWx0KSA9PiByZXN1bHQgIT09IG51bGwgJiZcbiAgICAgICAgdHlwZW9mIHJlc3VsdCA9PT0gJ29iamVjdCcgJiZcbiAgICAgICAgdHlwZW9mIHJlc3VsdC5vYmplY3RJZCA9PT0gJ251bWJlcicgJiZcbiAgICAgICAgcmVzdWx0LnByb3BlcnRpZXMgIT09IG51bGwgJiZcbiAgICAgICAgdHlwZW9mIHJlc3VsdC5wcm9wZXJ0aWVzID09PSAnb2JqZWN0Jyk7XG59XG5leHBvcnQgY29uc3QgZmV0Y2hDcm1TZWFyY2ggPSBhc3luYyAocmVxdWVzdCwgb3B0aW9ucykgPT4ge1xuICAgIGxldCByZXNwb25zZTtcbiAgICBsZXQgcmVzdWx0O1xuICAgIHRyeSB7XG4gICAgICAgIHJlc3BvbnNlID0gYXdhaXQgZ2V0V29ya2VyR2xvYmFscygpLmhzV29ya2VyQVBJLmZldGNoQ3JtU2VhcmNoKHJlcXVlc3QsIG9wdGlvbnMpO1xuICAgICAgICByZXN1bHQgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgfVxuICAgIGNhdGNoIChlcnJvcikge1xuICAgICAgICB0aHJvdyBlcnJvciBpbnN0YW5jZW9mIEVycm9yXG4gICAgICAgICAgICA/IGVycm9yXG4gICAgICAgICAgICA6IG5ldyBFcnJvcignRmFpbGVkIHRvIGZldGNoIENSTSBzZWFyY2ggcmVzdWx0czogVW5rbm93biBlcnJvcicpO1xuICAgIH1cbiAgICBpZiAocmVzdWx0LmVycm9yKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihyZXN1bHQuZXJyb3IpO1xuICAgIH1cbiAgICBpZiAoIWlzQ3JtU2VhcmNoUmVzcG9uc2UocmVzdWx0LmRhdGEpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignSW52YWxpZCByZXNwb25zZSBmb3JtYXQnKTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgICAgZGF0YTogcmVzdWx0LmRhdGEsXG4gICAgICAgIGNsZWFudXA6IHJlc3VsdC5jbGVhbnVwIHx8ICgoKSA9PiB7IH0pLFxuICAgIH07XG59O1xuIiwiaW1wb3J0IHsgY3JlYXRlUGFnaW5hdGVkSG9vaywgfSBmcm9tICcuLi9pbnRlcm5hbC9jcmVhdGVQYWdpbmF0ZWRIb29rLmpzJztcbmltcG9ydCB7IGZldGNoQ3JtU2VhcmNoIH0gZnJvbSAnLi91dGlscy9mZXRjaENybVNlYXJjaC5qcyc7XG5jb25zdCBERUZBVUxUX09QVElPTlMgPSB7fTtcbi8qKlxuICogQGRlcHJlY2F0ZWQgVXNlIGB1c2VSZWNvcmRTZWFyY2hgIGluc3RlYWQuXG4gKi9cbmV4cG9ydCBjb25zdCB1c2VDcm1TZWFyY2ggPSBjcmVhdGVQYWdpbmF0ZWRIb29rKHtcbiAgICBob29rTmFtZTogJ3VzZUNybVNlYXJjaCcsXG4gICAgZmV0Y2hGbjogKGNvbmZpZywgb3B0aW9ucywgY3Vyc29yLCBwYWdlU2l6ZSkgPT4gZmV0Y2hDcm1TZWFyY2goe1xuICAgICAgICBvYmplY3RUeXBlOiBjb25maWc/Lm9iamVjdFR5cGUsXG4gICAgICAgIHByb3BlcnRpZXM6IGNvbmZpZz8ucHJvcGVydGllcyxcbiAgICAgICAgcXVlcnk6IGNvbmZpZz8ucXVlcnksXG4gICAgICAgIGZpbHRlckdyb3VwczogY29uZmlnPy5maWx0ZXJHcm91cHMsXG4gICAgICAgIHNvcnRzOiBjb25maWc/LnNvcnRzLFxuICAgICAgICBwYWdlTGVuZ3RoOiBwYWdlU2l6ZSxcbiAgICAgICAgYWZ0ZXI6IGN1cnNvcixcbiAgICB9LCB7XG4gICAgICAgIHByb3BlcnRpZXNUb0Zvcm1hdDogb3B0aW9ucy5wcm9wZXJ0aWVzVG9Gb3JtYXQsXG4gICAgICAgIGZvcm1hdHRpbmdPcHRpb25zOiBvcHRpb25zLmZvcm1hdHRpbmdPcHRpb25zLFxuICAgIH0pLFxuICAgIGV4dHJhY3RQYWdlOiAoZGF0YSkgPT4gKHtcbiAgICAgICAgcmVzdWx0czogZGF0YS5yZXN1bHRzLFxuICAgICAgICBoYXNNb3JlOiBkYXRhLmhhc01vcmUsXG4gICAgICAgIG5leHRDdXJzb3I6IGRhdGEuYWZ0ZXIsXG4gICAgICAgIHRvdGFsOiBkYXRhLnRvdGFsLFxuICAgIH0pLFxuICAgIGRlZmF1bHRPcHRpb25zOiBERUZBVUxUX09QVElPTlMsXG4gICAgZGVmYXVsdEVycm9yTWVzc2FnZTogJ0ZhaWxlZCB0byBmZXRjaCBDUk0gc2VhcmNoIHJlc3VsdHMnLFxuICAgIGluaXRpYWxUb3RhbDogMCxcbn0pO1xuIiwiaW1wb3J0IHsgdXNlUmVkdWNlciB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUZldGNoTGlmZWN5Y2xlIH0gZnJvbSAnLi4vaG9va3MvdXRpbHMvdXNlRmV0Y2hMaWZlY3ljbGUuanMnO1xuaW1wb3J0IHsgY3JlYXRlTW9ja0F3YXJlSG9vaywgdXNlU3RhYmxlVmFsdWUgfSBmcm9tICcuL2hvb2stdXRpbHMuanMnO1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVVucGFnaW5hdGVkSG9vayhvcHRpb25zKSB7XG4gICAgY29uc3QgeyBob29rTmFtZSwgZmV0Y2hGbiwgZXh0cmFjdERhdGEsIGRlZmF1bHREYXRhLCBkZWZhdWx0T3B0aW9ucywgZGVmYXVsdEVycm9yTWVzc2FnZSwgfSA9IG9wdGlvbnM7XG4gICAgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFN0YXRlKCkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgZGF0YTogZGVmYXVsdERhdGEsXG4gICAgICAgICAgICBlcnJvcjogbnVsbCxcbiAgICAgICAgICAgIGlzTG9hZGluZzogdHJ1ZSxcbiAgICAgICAgICAgIGlzUmVmZXRjaGluZzogZmFsc2UsXG4gICAgICAgIH07XG4gICAgfVxuICAgIGZ1bmN0aW9uIHVucGFnaW5hdGVkUmVkdWNlcihzdGF0ZSwgYWN0aW9uKSB7XG4gICAgICAgIHN3aXRjaCAoYWN0aW9uLnR5cGUpIHtcbiAgICAgICAgICAgIGNhc2UgJ0ZFVENIX1NUQVJUJzpcbiAgICAgICAgICAgICAgICByZXR1cm4geyAuLi5zdGF0ZSwgaXNMb2FkaW5nOiB0cnVlLCBlcnJvcjogbnVsbCB9O1xuICAgICAgICAgICAgY2FzZSAnRkVUQ0hfU1VDQ0VTUyc6XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgICAgICAgICAgICAgIGlzTG9hZGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IGFjdGlvbi5wYXlsb2FkLFxuICAgICAgICAgICAgICAgICAgICBlcnJvcjogbnVsbCxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgY2FzZSAnRkVUQ0hfRVJST1InOlxuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnN0YXRlLFxuICAgICAgICAgICAgICAgICAgICBpc0xvYWRpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICBlcnJvcjogYWN0aW9uLnBheWxvYWQsXG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IGRlZmF1bHREYXRhLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICBjYXNlICdSRUZFVENIX1NUQVJUJzpcbiAgICAgICAgICAgICAgICByZXR1cm4geyAuLi5zdGF0ZSwgaXNSZWZldGNoaW5nOiB0cnVlLCBlcnJvcjogbnVsbCB9O1xuICAgICAgICAgICAgY2FzZSAnUkVGRVRDSF9TVUNDRVNTJzpcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgICAgICAgICAgICAgaXNSZWZldGNoaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgZGF0YTogYWN0aW9uLnBheWxvYWQsXG4gICAgICAgICAgICAgICAgICAgIGVycm9yOiBudWxsLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICBjYXNlICdSRUZFVENIX0VSUk9SJzpcbiAgICAgICAgICAgICAgICByZXR1cm4geyAuLi5zdGF0ZSwgaXNSZWZldGNoaW5nOiBmYWxzZSwgZXJyb3I6IGFjdGlvbi5wYXlsb2FkIH07XG4gICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgIHJldHVybiBzdGF0ZTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBmdW5jdGlvbiB1c2VVbnBhZ2luYXRlZEhvb2tJbnRlcm5hbChjb25maWcsIGhvb2tPcHRpb25zID0gZGVmYXVsdE9wdGlvbnMpIHtcbiAgICAgICAgY29uc3QgW3N0YXRlLCBkaXNwYXRjaF0gPSB1c2VSZWR1Y2VyKHVucGFnaW5hdGVkUmVkdWNlciwgdW5kZWZpbmVkLCBjcmVhdGVJbml0aWFsU3RhdGUpO1xuICAgICAgICBjb25zdCBzdGFibGVDb25maWcgPSB1c2VTdGFibGVWYWx1ZShjb25maWcpO1xuICAgICAgICBjb25zdCBzdGFibGVPcHRpb25zID0gdXNlU3RhYmxlVmFsdWUoaG9va09wdGlvbnMpO1xuICAgICAgICBjb25zdCB7IHJlZmV0Y2ggfSA9IHVzZUZldGNoTGlmZWN5Y2xlKHtcbiAgICAgICAgICAgIGZldGNoRm46IChzaWduYWwpID0+IGZldGNoRm4oc3RhYmxlQ29uZmlnLCBzdGFibGVPcHRpb25zLCAocHJvZ3Jlc3NpdmVEYXRhKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKCFzaWduYWwuY2FuY2VsbGVkKSB7XG4gICAgICAgICAgICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU6IHNpZ25hbC5pc1JlZmV0Y2ggPyAnUkVGRVRDSF9TVUNDRVNTJyA6ICdGRVRDSF9TVUNDRVNTJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHBheWxvYWQ6IGV4dHJhY3REYXRhKHByb2dyZXNzaXZlRGF0YSksXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgY2FsbGJhY2tzOiB7XG4gICAgICAgICAgICAgICAgb25TdGFydDogKHsgaXNSZWZldGNoIH0pID0+IGRpc3BhdGNoKHsgdHlwZTogaXNSZWZldGNoID8gJ1JFRkVUQ0hfU1RBUlQnIDogJ0ZFVENIX1NUQVJUJyB9KSxcbiAgICAgICAgICAgICAgICBvblN1Y2Nlc3M6IChkYXRhLCB7IGlzUmVmZXRjaCB9KSA9PiBkaXNwYXRjaCh7XG4gICAgICAgICAgICAgICAgICAgIHR5cGU6IGlzUmVmZXRjaCA/ICdSRUZFVENIX1NVQ0NFU1MnIDogJ0ZFVENIX1NVQ0NFU1MnLFxuICAgICAgICAgICAgICAgICAgICBwYXlsb2FkOiBleHRyYWN0RGF0YShkYXRhKSxcbiAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICBvbkVycm9yOiAoZXJyb3IsIHsgaXNSZWZldGNoIH0pID0+IGRpc3BhdGNoKHtcbiAgICAgICAgICAgICAgICAgICAgdHlwZTogaXNSZWZldGNoID8gJ1JFRkVUQ0hfRVJST1InIDogJ0ZFVENIX0VSUk9SJyxcbiAgICAgICAgICAgICAgICAgICAgcGF5bG9hZDogZXJyb3IsXG4gICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgZGVwczogW3N0YWJsZUNvbmZpZywgc3RhYmxlT3B0aW9uc10sXG4gICAgICAgICAgICBkZWZhdWx0RXJyb3JNZXNzYWdlLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGRhdGE6IHN0YXRlLmRhdGEsXG4gICAgICAgICAgICBlcnJvcjogc3RhdGUuZXJyb3IsXG4gICAgICAgICAgICBpc0xvYWRpbmc6IHN0YXRlLmlzTG9hZGluZyxcbiAgICAgICAgICAgIGlzUmVmZXRjaGluZzogc3RhdGUuaXNSZWZldGNoaW5nLFxuICAgICAgICAgICAgcmVmZXRjaCxcbiAgICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIGhvb2tOYW1lXG4gICAgICAgID8gY3JlYXRlTW9ja0F3YXJlSG9vayhob29rTmFtZSwgdXNlVW5wYWdpbmF0ZWRIb29rSW50ZXJuYWwpXG4gICAgICAgIDogdXNlVW5wYWdpbmF0ZWRIb29rSW50ZXJuYWw7XG59XG4iLCJleHBvcnQgYXN5bmMgZnVuY3Rpb24gZmV0Y2hGcm9tV29ya2VyKHsgY2FsbCwgaXNWYWxpZCwgZmFsbGJhY2tNZXNzYWdlLCB9KSB7XG4gICAgbGV0IHJlc3VsdDtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNhbGwoKTtcbiAgICAgICAgcmVzdWx0ID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgIH1cbiAgICBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgdGhyb3cgZXJyb3IgaW5zdGFuY2VvZiBFcnJvciA/IGVycm9yIDogbmV3IEVycm9yKGZhbGxiYWNrTWVzc2FnZSk7XG4gICAgfVxuICAgIGlmICh0eXBlb2YgcmVzdWx0ICE9PSAnb2JqZWN0JyB8fCByZXN1bHQgPT09IG51bGwpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdJbnZhbGlkIHJlc3BvbnNlIGZvcm1hdCcpO1xuICAgIH1cbiAgICBpZiAoJ2Vycm9yJyBpbiByZXN1bHQgJiYgcmVzdWx0LmVycm9yKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihTdHJpbmcocmVzdWx0LmVycm9yKSk7XG4gICAgfVxuICAgIGlmICghKCdkYXRhJyBpbiByZXN1bHQpIHx8ICFpc1ZhbGlkKHJlc3VsdC5kYXRhKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0ludmFsaWQgcmVzcG9uc2UgZm9ybWF0Jyk7XG4gICAgfVxuICAgIGNvbnN0IHsgY2xlYW51cCB9ID0gJ2NsZWFudXAnIGluIHJlc3VsdCA/IHJlc3VsdCA6IHsgY2xlYW51cDogdW5kZWZpbmVkIH07XG4gICAgcmV0dXJuIHtcbiAgICAgICAgZGF0YTogcmVzdWx0LmRhdGEsXG4gICAgICAgIGNsZWFudXA6IHR5cGVvZiBjbGVhbnVwID09PSAnZnVuY3Rpb24nID8gKCkgPT4gY2xlYW51cCgpIDogKCkgPT4geyB9LFxuICAgIH07XG59XG4iLCJleHBvcnQgZnVuY3Rpb24gaXNSZWNvcmRQcm9wZXJ0aWVzUmVzcG9uc2UoZGF0YSkge1xuICAgIGlmICh0eXBlb2YgZGF0YSAhPT0gJ29iamVjdCcgfHwgZGF0YSA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiBPYmplY3QudmFsdWVzKGRhdGEpLmV2ZXJ5KCh2YWx1ZSkgPT4gdHlwZW9mIHZhbHVlID09PSAnc3RyaW5nJyB8fCB2YWx1ZSA9PT0gbnVsbCk7XG59XG4iLCJpbXBvcnQgeyBmZXRjaEZyb21Xb3JrZXIgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9mZXRjaEZyb21Xb3JrZXIuanMnO1xuaW1wb3J0IHsgZ2V0V29ya2VyR2xvYmFscyB9IGZyb20gJy4uLy4uL2ludGVybmFsL2dsb2JhbC11dGlscy5qcyc7XG5pbXBvcnQgeyBpc1JlY29yZFByb3BlcnRpZXNSZXNwb25zZSB9IGZyb20gJy4uLy4uL2ludGVybmFsL3JlY29yZFByb3BlcnRpZXNSZXNwb25zZS5qcyc7XG5leHBvcnQgY29uc3QgZmV0Y2hSZWNvcmRQcm9wZXJ0aWVzID0gKG9wdGlvbnMpID0+IGZldGNoRnJvbVdvcmtlcih7XG4gICAgY2FsbDogKCkgPT4gZ2V0V29ya2VyR2xvYmFscygpLmhzV29ya2VyQVBJLmZldGNoUmVjb3JkUHJvcGVydGllcyhvcHRpb25zKSxcbiAgICBpc1ZhbGlkOiBpc1JlY29yZFByb3BlcnRpZXNSZXNwb25zZSxcbiAgICBmYWxsYmFja01lc3NhZ2U6ICdGYWlsZWQgdG8gZmV0Y2ggcmVjb3JkIHByb3BlcnRpZXM6IFVua25vd24gZXJyb3InLFxufSk7XG4iLCJpbXBvcnQgeyBjcmVhdGVVbnBhZ2luYXRlZEhvb2sgfSBmcm9tICcuLi9pbnRlcm5hbC9jcmVhdGVVbnBhZ2luYXRlZEhvb2suanMnO1xuaW1wb3J0IHsgY3JlYXRlTW9ja0F3YXJlSG9vayB9IGZyb20gJy4uL2ludGVybmFsL2hvb2stdXRpbHMuanMnO1xuaW1wb3J0IHsgZmV0Y2hSZWNvcmRQcm9wZXJ0aWVzIH0gZnJvbSAnLi91dGlscy9mZXRjaFJlY29yZFByb3BlcnRpZXMuanMnO1xuY29uc3QgREVGQVVMVF9PUFRJT05TID0ge307XG5jb25zdCBfdXNlUmVjb3JkUHJvcGVydGllc0Jhc2UgPSBjcmVhdGVVbnBhZ2luYXRlZEhvb2soe1xuICAgIGZldGNoRm46IChjb25maWcsIG9wdGlvbnMpID0+IGZldGNoUmVjb3JkUHJvcGVydGllcyh7IC4uLmNvbmZpZywgZm9ybWF0OiBvcHRpb25zIH0pLFxuICAgIGV4dHJhY3REYXRhOiAoZGF0YSkgPT4gZGF0YSxcbiAgICBkZWZhdWx0RGF0YToge30sXG4gICAgZGVmYXVsdE9wdGlvbnM6IERFRkFVTFRfT1BUSU9OUyxcbiAgICBkZWZhdWx0RXJyb3JNZXNzYWdlOiAnRmFpbGVkIHRvIGZldGNoIHJlY29yZCBwcm9wZXJ0aWVzJyxcbn0pO1xuZnVuY3Rpb24gdXNlUmVjb3JkUHJvcGVydGllc0ludGVybmFsKHsgZm9ybWF0ID0gREVGQVVMVF9PUFRJT05TLCAuLi5jb25maWcgfSkge1xuICAgIGNvbnN0IHsgZGF0YSwgZXJyb3IsIGlzTG9hZGluZywgaXNSZWZldGNoaW5nLCByZWZldGNoIH0gPSBfdXNlUmVjb3JkUHJvcGVydGllc0Jhc2UoY29uZmlnLCBmb3JtYXQpO1xuICAgIHJldHVybiB7IHByb3BlcnRpZXM6IGRhdGEsIGVycm9yLCBpc0xvYWRpbmcsIGlzUmVmZXRjaGluZywgcmVmZXRjaCB9O1xufVxuZXhwb3J0IGNvbnN0IHVzZVJlY29yZFByb3BlcnRpZXMgPSBjcmVhdGVNb2NrQXdhcmVIb29rKCd1c2VSZWNvcmRQcm9wZXJ0aWVzJywgdXNlUmVjb3JkUHJvcGVydGllc0ludGVybmFsKTtcbiIsImZ1bmN0aW9uIGlzUmVjb3JkKHZhbHVlKSB7XG4gICAgcmV0dXJuIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgIT09IG51bGw7XG59XG5leHBvcnQgZnVuY3Rpb24gaXNSZWNvcmRBc3NvY2lhdGlvbnNSZXNwb25zZShkYXRhKSB7XG4gICAgaWYgKCFpc1JlY29yZChkYXRhKSB8fFxuICAgICAgICAhQXJyYXkuaXNBcnJheShkYXRhLnJlc3VsdHMpIHx8XG4gICAgICAgIHR5cGVvZiBkYXRhLmhhc01vcmUgIT09ICdib29sZWFuJyB8fFxuICAgICAgICAoZGF0YS5uZXh0QWZ0ZXIgIT09IHVuZGVmaW5lZCAmJiB0eXBlb2YgZGF0YS5uZXh0QWZ0ZXIgIT09ICdzdHJpbmcnKSkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiBkYXRhLnJlc3VsdHMuZXZlcnkoKHJlc3VsdCkgPT4gaXNSZWNvcmQocmVzdWx0KSAmJlxuICAgICAgICB0eXBlb2YgcmVzdWx0LnRvT2JqZWN0SWQgPT09ICdudW1iZXInICYmXG4gICAgICAgIEFycmF5LmlzQXJyYXkocmVzdWx0LmFzc29jaWF0aW9uVHlwZXMpICYmXG4gICAgICAgIGlzUmVjb3JkKHJlc3VsdC5wcm9wZXJ0aWVzKSk7XG59XG4iLCJpbXBvcnQgeyBmZXRjaEZyb21Xb3JrZXIgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9mZXRjaEZyb21Xb3JrZXIuanMnO1xuaW1wb3J0IHsgZ2V0V29ya2VyR2xvYmFscyB9IGZyb20gJy4uLy4uL2ludGVybmFsL2dsb2JhbC11dGlscy5qcyc7XG5pbXBvcnQgeyBpc1JlY29yZEFzc29jaWF0aW9uc1Jlc3BvbnNlIH0gZnJvbSAnLi4vLi4vaW50ZXJuYWwvcmVjb3JkQXNzb2NpYXRpb25zUmVzcG9uc2UuanMnO1xuZXhwb3J0IGNvbnN0IGZldGNoUmVjb3JkQXNzb2NpYXRpb25zID0gKHJlcXVlc3QpID0+IGZldGNoRnJvbVdvcmtlcih7XG4gICAgY2FsbDogKCkgPT4gZ2V0V29ya2VyR2xvYmFscygpLmhzV29ya2VyQVBJLmZldGNoUmVjb3JkQXNzb2NpYXRpb25zKHJlcXVlc3QpLFxuICAgIGlzVmFsaWQ6IGlzUmVjb3JkQXNzb2NpYXRpb25zUmVzcG9uc2UsXG4gICAgZmFsbGJhY2tNZXNzYWdlOiAnRmFpbGVkIHRvIGZldGNoIHJlY29yZCBhc3NvY2lhdGlvbnM6IFVua25vd24gZXJyb3InLFxufSk7XG4iLCJpbXBvcnQgeyBjcmVhdGVQYWdpbmF0ZWRIb29rLCB9IGZyb20gJy4uL2ludGVybmFsL2NyZWF0ZVBhZ2luYXRlZEhvb2suanMnO1xuaW1wb3J0IHsgY3JlYXRlTW9ja0F3YXJlSG9vayB9IGZyb20gJy4uL2ludGVybmFsL2hvb2stdXRpbHMuanMnO1xuaW1wb3J0IHsgZmV0Y2hSZWNvcmRBc3NvY2lhdGlvbnMgfSBmcm9tICcuL3V0aWxzL2ZldGNoUmVjb3JkQXNzb2NpYXRpb25zLmpzJztcbmNvbnN0IERFRkFVTFRfT1BUSU9OUyA9IHt9O1xuY29uc3QgX3VzZVJlY29yZEFzc29jaWF0aW9uc0Jhc2UgPSBjcmVhdGVQYWdpbmF0ZWRIb29rKHtcbiAgICBmZXRjaEZuOiAoY29uZmlnLCBvcHRpb25zLCBjdXJzb3IsIHBhZ2VTaXplKSA9PiBmZXRjaFJlY29yZEFzc29jaWF0aW9ucyh7XG4gICAgICAgIGZyb21PYmplY3RUeXBlOiBjb25maWcuZnJvbU9iamVjdFR5cGUsXG4gICAgICAgIGZyb21SZWNvcmRJZDogY29uZmlnLmZyb21SZWNvcmRJZCxcbiAgICAgICAgdG9PYmplY3RUeXBlOiBjb25maWcudG9PYmplY3RUeXBlLFxuICAgICAgICBwcm9wZXJ0aWVzOiBjb25maWcucHJvcGVydGllcyxcbiAgICAgICAgcGFnZVNpemUsXG4gICAgICAgIGFmdGVyOiBjdXJzb3IsXG4gICAgICAgIGZvcm1hdDogb3B0aW9ucyxcbiAgICB9KSxcbiAgICBleHRyYWN0UGFnZTogKGRhdGEpID0+ICh7XG4gICAgICAgIHJlc3VsdHM6IGRhdGEucmVzdWx0cyxcbiAgICAgICAgaGFzTW9yZTogZGF0YS5oYXNNb3JlLFxuICAgICAgICBuZXh0Q3Vyc29yOiBkYXRhLm5leHRBZnRlcixcbiAgICB9KSxcbiAgICBkZWZhdWx0T3B0aW9uczogREVGQVVMVF9PUFRJT05TLFxuICAgIGRlZmF1bHRFcnJvck1lc3NhZ2U6ICdGYWlsZWQgdG8gZmV0Y2ggcmVjb3JkIGFzc29jaWF0aW9ucycsXG59KTtcbmZ1bmN0aW9uIHVzZVJlY29yZEFzc29jaWF0aW9uc0ludGVybmFsKHsgZm9ybWF0ID0gREVGQVVMVF9PUFRJT05TLCBwYWdlU2l6ZSwgLi4uY29uZmlnIH0pIHtcbiAgICByZXR1cm4gX3VzZVJlY29yZEFzc29jaWF0aW9uc0Jhc2UoeyAuLi5jb25maWcsIHBhZ2VMZW5ndGg6IHBhZ2VTaXplIH0sIGZvcm1hdCk7XG59XG5leHBvcnQgY29uc3QgdXNlUmVjb3JkQXNzb2NpYXRpb25zID0gY3JlYXRlTW9ja0F3YXJlSG9vaygndXNlUmVjb3JkQXNzb2NpYXRpb25zJywgdXNlUmVjb3JkQXNzb2NpYXRpb25zSW50ZXJuYWwpO1xuIiwiZnVuY3Rpb24gaXNSZWNvcmQodmFsdWUpIHtcbiAgICByZXR1cm4gdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAhPT0gbnVsbDtcbn1cbmV4cG9ydCBmdW5jdGlvbiBpc1JlY29yZFNlYXJjaFJlc3BvbnNlKGRhdGEpIHtcbiAgICBpZiAoIWlzUmVjb3JkKGRhdGEpIHx8XG4gICAgICAgICFBcnJheS5pc0FycmF5KGRhdGEucmVzdWx0cykgfHxcbiAgICAgICAgdHlwZW9mIGRhdGEudG90YWwgIT09ICdudW1iZXInIHx8XG4gICAgICAgIHR5cGVvZiBkYXRhLmhhc01vcmUgIT09ICdib29sZWFuJyB8fFxuICAgICAgICAoZGF0YS5uZXh0QWZ0ZXIgIT09IHVuZGVmaW5lZCAmJiB0eXBlb2YgZGF0YS5uZXh0QWZ0ZXIgIT09ICdzdHJpbmcnKSkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiBkYXRhLnJlc3VsdHMuZXZlcnkoKHJlc3VsdCkgPT4gaXNSZWNvcmQocmVzdWx0KSAmJlxuICAgICAgICB0eXBlb2YgcmVzdWx0Lm9iamVjdElkID09PSAnbnVtYmVyJyAmJlxuICAgICAgICBpc1JlY29yZChyZXN1bHQucHJvcGVydGllcykpO1xufVxuIiwiaW1wb3J0IHsgZmV0Y2hGcm9tV29ya2VyIH0gZnJvbSAnLi4vLi4vaW50ZXJuYWwvZmV0Y2hGcm9tV29ya2VyLmpzJztcbmltcG9ydCB7IGdldFdvcmtlckdsb2JhbHMgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9nbG9iYWwtdXRpbHMuanMnO1xuaW1wb3J0IHsgaXNSZWNvcmRTZWFyY2hSZXNwb25zZSB9IGZyb20gJy4uLy4uL2ludGVybmFsL3JlY29yZFNlYXJjaFJlc3BvbnNlLmpzJztcbmV4cG9ydCBjb25zdCBmZXRjaFJlY29yZFNlYXJjaCA9IChyZXF1ZXN0KSA9PiBmZXRjaEZyb21Xb3JrZXIoe1xuICAgIGNhbGw6ICgpID0+IGdldFdvcmtlckdsb2JhbHMoKS5oc1dvcmtlckFQSS5mZXRjaFJlY29yZFNlYXJjaChyZXF1ZXN0KSxcbiAgICBpc1ZhbGlkOiBpc1JlY29yZFNlYXJjaFJlc3BvbnNlLFxuICAgIGZhbGxiYWNrTWVzc2FnZTogJ0ZhaWxlZCB0byBmZXRjaCByZWNvcmQgc2VhcmNoIHJlc3VsdHM6IFVua25vd24gZXJyb3InLFxufSk7XG4iLCJpbXBvcnQgeyBjcmVhdGVQYWdpbmF0ZWRIb29rLCB9IGZyb20gJy4uL2ludGVybmFsL2NyZWF0ZVBhZ2luYXRlZEhvb2suanMnO1xuaW1wb3J0IHsgY3JlYXRlTW9ja0F3YXJlSG9vayB9IGZyb20gJy4uL2ludGVybmFsL2hvb2stdXRpbHMuanMnO1xuaW1wb3J0IHsgZmV0Y2hSZWNvcmRTZWFyY2ggfSBmcm9tICcuL3V0aWxzL2ZldGNoUmVjb3JkU2VhcmNoLmpzJztcbmNvbnN0IERFRkFVTFRfT1BUSU9OUyA9IHt9O1xuY29uc3QgX3VzZVJlY29yZFNlYXJjaEJhc2UgPSBjcmVhdGVQYWdpbmF0ZWRIb29rKHtcbiAgICBmZXRjaEZuOiAoY29uZmlnLCBvcHRpb25zLCBjdXJzb3IsIHBhZ2VTaXplKSA9PiBmZXRjaFJlY29yZFNlYXJjaCh7XG4gICAgICAgIG9iamVjdFR5cGU6IGNvbmZpZy5vYmplY3RUeXBlLFxuICAgICAgICBwcm9wZXJ0aWVzOiBjb25maWcucHJvcGVydGllcyxcbiAgICAgICAgcXVlcnk6IGNvbmZpZy5xdWVyeSxcbiAgICAgICAgZmlsdGVyR3JvdXBzOiBjb25maWcuZmlsdGVyR3JvdXBzLFxuICAgICAgICBzb3J0czogY29uZmlnLnNvcnRzLFxuICAgICAgICBwYWdlU2l6ZSxcbiAgICAgICAgYWZ0ZXI6IGN1cnNvcixcbiAgICAgICAgZm9ybWF0OiBvcHRpb25zLFxuICAgIH0pLFxuICAgIGV4dHJhY3RQYWdlOiAoZGF0YSkgPT4gKHtcbiAgICAgICAgcmVzdWx0czogZGF0YS5yZXN1bHRzLFxuICAgICAgICBoYXNNb3JlOiBkYXRhLmhhc01vcmUsXG4gICAgICAgIG5leHRDdXJzb3I6IGRhdGEubmV4dEFmdGVyLFxuICAgICAgICB0b3RhbDogZGF0YS50b3RhbCxcbiAgICB9KSxcbiAgICBkZWZhdWx0T3B0aW9uczogREVGQVVMVF9PUFRJT05TLFxuICAgIGRlZmF1bHRFcnJvck1lc3NhZ2U6ICdGYWlsZWQgdG8gZmV0Y2ggcmVjb3JkIHNlYXJjaCByZXN1bHRzJyxcbiAgICBpbml0aWFsVG90YWw6IDAsXG59KTtcbmZ1bmN0aW9uIHVzZVJlY29yZFNlYXJjaEludGVybmFsKHsgZm9ybWF0ID0gREVGQVVMVF9PUFRJT05TLCBwYWdlU2l6ZSwgLi4uY29uZmlnIH0pIHtcbiAgICByZXR1cm4gX3VzZVJlY29yZFNlYXJjaEJhc2UoeyAuLi5jb25maWcsIHBhZ2VMZW5ndGg6IHBhZ2VTaXplIH0sIGZvcm1hdCk7XG59XG5leHBvcnQgY29uc3QgdXNlUmVjb3JkU2VhcmNoID0gY3JlYXRlTW9ja0F3YXJlSG9vaygndXNlUmVjb3JkU2VhcmNoJywgdXNlUmVjb3JkU2VhcmNoSW50ZXJuYWwpO1xuIiwiLyogTWFkZSBieSBzY3JpcHRzL2h1YnNwb3QtYnVpbGQudHMgZnJvbSBzcmMvLiBEb24ndCBlZGl0OiBidWlsZCBpdCBhZ2Fpbi4gKi9cblxuLy8gc3JjL2NvbmZpZy50c1xudmFyIHNpdGVVcmwgPSBcImh0dHBzOi8vcmVzdWx0aWZ5LmdpdGh1Yi5pby93ZWJzaXRlLXBhY2thZ2VzL1wiO1xudmFyIGNvbmZpZyA9IHtcbiAgaXRlbXM6IHtcbiAgICB0ZW1wbGF0ZXM6IHsgcGxhY2U6IFwiYmFzaWNzXCIsIHVuaXQ6IFwidGVtcGxhdGVzXCIsIHN0YXJ0OiAzLCBtYXg6IDUwIH0sXG4gICAgc2VjdGlvbnM6IHsgcGxhY2U6IFwiYmFzaWNzXCIsIHVuaXQ6IFwic2VjdGlvbnNcIiwgc3RhcnQ6IDEwLCBtYXg6IDEwMCB9LFxuICAgIG1lbnU6IHsgcGxhY2U6IFwiYmFzaWNzXCIsIG9wdGlvbnM6IHsgU2ltcGxlOiB7IHN0YXJ0OiAxIH0gfSB9LFxuICAgIGhlYWRlcjogeyBwbGFjZTogXCJiYXNpY3NcIiB9LFxuICAgIGZvb3RlcjogeyBwbGFjZTogXCJiYXNpY3NcIiB9LFxuICAgIHNldHVwOiB7IHBsYWNlOiBcImJhc2ljc1wiIH0sXG4gICAga2lja29mZjogeyBwbGFjZTogXCJiYXNpY3NcIiwgdHlwZTogXCJwcm9qZWN0XCIgfSxcbiAgICB0cmFpbmluZzogeyBwbGFjZTogXCJiYXNpY3NcIiwgdHlwZTogXCJwcm9qZWN0XCIsIHVuaXQ6IFwic2Vzc2lvbnNcIiwgc3RhcnQ6IDIsIG1heDogNDAgfSxcbiAgICBcImJsb2ctc2V0dXBzXCI6IHtcbiAgICAgIHBsYWNlOiBcImJsb2dcIixcbiAgICAgIHVuaXQ6IFwiYmxvZ3NcIixcbiAgICAgIHN0YXJ0OiAxLFxuICAgICAgbWF4OiAxMDAsXG4gICAgICB0aWVyOiBcInByb2Zlc3Npb25hbCBmcm9tIDJcIlxuICAgIH0sXG4gICAgXCJibG9nLWxpc3RcIjogeyBwbGFjZTogXCJibG9nXCIgfSxcbiAgICBcImJsb2ctcG9zdFwiOiB7IHBsYWNlOiBcImJsb2dcIiB9LFxuICAgIFwiYmxvZy1yZWNlbnRcIjogeyBwbGFjZTogXCJibG9nXCIgfSxcbiAgICBcImN1c3RvbS1mb3Jtc1wiOiB7IHBsYWNlOiBcInNoZWxmXCIsIHVuaXQ6IFwiZm9ybXNcIiwgc3RhcnQ6IDEsIG1heDogMjAgfSxcbiAgICBzZWFyY2g6IHsgcGxhY2U6IFwic2hlbGZcIiB9LFxuICAgIFwibGFuZGluZy10ZW1wbGF0ZXNcIjogeyBwbGFjZTogXCJzaGVsZlwiLCB1bml0OiBcInRlbXBsYXRlc1wiLCBzdGFydDogMSwgbWF4OiA1MCB9LFxuICAgIFwiY29udGVudC1ob3Vyc1wiOiB7IHBsYWNlOiBcInNoZWxmXCIsIHR5cGU6IFwiY29udGVudFwiLCB1bml0OiBcImhvdXJzXCIsIHN0YXJ0OiAwLCBtYXg6IDkwMCB9LFxuICAgIFwibWlncmF0ZS1wb3N0c1wiOiB7IHBsYWNlOiBcInNoZWxmXCIsIHR5cGU6IFwiY29udGVudFwiLCB1bml0OiBcImhvdXJzXCIsIHN0YXJ0OiAwLCBtYXg6IDkwMCB9LFxuICAgIFwibWlncmF0ZS1wYWdlc1wiOiB7IHBsYWNlOiBcInNoZWxmXCIsIHR5cGU6IFwiY29udGVudFwiLCB1bml0OiBcImhvdXJzXCIsIHN0YXJ0OiAwLCBtYXg6IDkwMCB9LFxuICAgIHN5c3RlbTogeyBwbGFjZTogXCJzaGVsZlwiIH0sXG4gICAgXCJleHRlcm5hbC1mb3Jtc1wiOiB7XG4gICAgICBwbGFjZTogXCJzaGVsZlwiLFxuICAgICAgc3RhdHVzOiBcInNvb25cIixcbiAgICAgIG9wdGlvbnM6IHsgSHViREI6IHsgdGllcjogXCJwcm9mZXNzaW9uYWxcIiB9LCBcIkV4dGVybmFsIEFQSVwiOiB7IHRpZXI6IFwiZW50ZXJwcmlzZVwiIH0gfVxuICAgIH0sXG4gICAgaHViZGI6IHsgcGxhY2U6IFwic2hlbGZcIiwgdW5pdDogXCJtb2R1bGVzXCIsIHN0YXJ0OiAxLCBtYXg6IDUwLCB0aWVyOiBcInByb2Zlc3Npb25hbFwiIH0sXG4gICAgXCJjcm0tc2VjdGlvblwiOiB7XG4gICAgICBwbGFjZTogXCJzaGVsZlwiLFxuICAgICAgc3RhdHVzOiBcInNvb25cIixcbiAgICAgIHVuaXQ6IFwibW9kdWxlc1wiLFxuICAgICAgc3RhcnQ6IDEsXG4gICAgICBtYXg6IDUwLFxuICAgICAgdGllcjogXCJwcm9mZXNzaW9uYWxcIlxuICAgIH0sXG4gICAgXCJjcm0tY3VzdG9tLXNlY3Rpb25cIjoge1xuICAgICAgcGxhY2U6IFwic2hlbGZcIixcbiAgICAgIHN0YXR1czogXCJzb29uXCIsXG4gICAgICB1bml0OiBcIm1vZHVsZXNcIixcbiAgICAgIHN0YXJ0OiAxLFxuICAgICAgbWF4OiA1MCxcbiAgICAgIHRpZXI6IFwiZW50ZXJwcmlzZVwiXG4gICAgfSxcbiAgICBcImNvb2tpZS1iYW5uZXJcIjogeyBwbGFjZTogXCJzaGVsZlwiIH0sXG4gICAgXCJwcm9kdWN0LWNhdGFsb2d1ZVwiOiB7XG4gICAgICBwbGFjZTogXCJjYXRhbG9ndWVcIixcbiAgICAgIHRpZXI6IFwicHJvZmVzc2lvbmFsXCIsXG4gICAgICBvcHRpb25zOiB7IFwiRHluYW1pYyBwYWdlczogU2ltcGxlXCI6IHsgc3RhcnQ6IDEgfSwgQ3VzdG9tOiB7IHVuaXQ6IFwiaG91cnNcIiB9IH1cbiAgICB9LFxuICAgIFwiY2F0YWxvZ3VlLWN1c3RvbVwiOiB7IHBsYWNlOiBcImNhdGFsb2d1ZVwiLCB1bml0OiBcImhvdXJzXCIsIHN0YXJ0OiAwLCBtYXg6IDkwMCB9LFxuICAgIFwiY2F0YWxvZ3VlLWNybVwiOiB7XG4gICAgICBwbGFjZTogXCJjYXRhbG9ndWVcIixcbiAgICAgIHN0YXR1czogXCJzb29uXCIsXG4gICAgICB0aWVyOiBcInByb2Zlc3Npb25hbFwiLFxuICAgICAgb3B0aW9uczogeyBcIkR5bmFtaWMgcGFnZXM6IFNpbXBsZVwiOiB7IHN0YXJ0OiAxIH0sIEN1c3RvbTogeyB1bml0OiBcImhvdXJzXCIgfSB9XG4gICAgfSxcbiAgICBcImNhdGFsb2d1ZS1vYmplY3RzXCI6IHtcbiAgICAgIHBsYWNlOiBcImNhdGFsb2d1ZVwiLFxuICAgICAgc3RhdHVzOiBcInNvb25cIixcbiAgICAgIHRpZXI6IFwiZW50ZXJwcmlzZVwiLFxuICAgICAgb3B0aW9uczogeyBcIkR5bmFtaWMgcGFnZXM6IFNpbXBsZVwiOiB7IHN0YXJ0OiAxIH0sIEN1c3RvbTogeyB1bml0OiBcImhvdXJzXCIgfSB9XG4gICAgfSxcbiAgICBcImZhdm9yaXRlLXByb2R1Y3RzXCI6IHsgcGxhY2U6IFwiY2F0YWxvZ3VlXCIsIHVuaXQ6IFwic2VjdGlvbnNcIiwgc3RhcnQ6IDEsIG1heDogNTAgfSxcbiAgICBcInJlbGF0ZWQtcHJvZHVjdHNcIjogeyBwbGFjZTogXCJjYXRhbG9ndWVcIiB9LFxuICAgIFwiY3VzdG9tLWludGVncmF0aW9uXCI6IHtcbiAgICAgIHBsYWNlOiBcInNoZWxmXCIsXG4gICAgICB1bml0OiBcImJ1aWxkIGFuZCBkZXNpZ24gaG91cnNcIixcbiAgICAgIHN0YXJ0OiAwLFxuICAgICAgbWF4OiA5MDAsXG4gICAgICB0aWVyOiBcInByb2Zlc3Npb25hbFwiXG4gICAgfSxcbiAgICBtZW1iZXJzaGlwOiB7XG4gICAgICBwbGFjZTogXCJtZW1iZXJzaGlwXCIsXG4gICAgICBzdGF0dXM6IFwic29vblwiLFxuICAgICAgdGllcjogXCJwcm9mZXNzaW9uYWxcIixcbiAgICAgIG9wdGlvbnM6IHsgSW52aXRhdGlvbjogeyBzdGFydDogMSB9IH1cbiAgICB9LFxuICAgIFwibWVtYmVyc2hpcC1ncm91cHNcIjoge1xuICAgICAgcGxhY2U6IFwibWVtYmVyc2hpcFwiLFxuICAgICAgdW5pdDogXCJhY2Nlc3MgZ3JvdXBzXCIsXG4gICAgICBzdGFydDogMSxcbiAgICAgIG1heDogMTAwLFxuICAgICAgdGllcjogXCJlbnRlcnByaXNlIGZyb20gM1wiXG4gICAgfSxcbiAgICBcIm1lbWJlcnNoaXAtc29jaWFsXCI6IHsgcGxhY2U6IFwibWVtYmVyc2hpcFwiLCBzdGF0dXM6IFwic29vblwiLCB0aWVyOiBcImVudGVycHJpc2VcIiB9LFxuICAgIFwibWVtYmVyc2hpcC1hcmVhXCI6IHtcbiAgICAgIHBsYWNlOiBcIm1lbWJlcnNoaXBcIixcbiAgICAgIHN0YXR1czogXCJzb29uXCIsXG4gICAgICB1bml0OiBcImJ1aWxkIGFuZCBkZXNpZ24gaG91cnNcIixcbiAgICAgIHN0YXJ0OiAwLFxuICAgICAgbWF4OiA5MDBcbiAgICB9XG4gIH0sXG4gIHJ1bGVzOiB7XG4gICAgXCJhaS12YXJpYW50cy1pbmNsdWRlZFwiOiA1LFxuICAgIFwiYWktdmFyaWFudHMtbWF4XCI6IDIwLFxuICAgIFwiYWktdmFyaWFudC1wZXJjZW50XCI6IDUwLFxuICAgIFwiYWktZGlzY291bnQtcGVyY2VudFwiOiAyMCxcbiAgICBcImFpLWRpc2NvdW50LWJhbmQtMi1mcm9tXCI6IDUwLFxuICAgIFwiYWktZGlzY291bnQtYmFuZC0yLXBlcmNlbnRcIjogMjUsXG4gICAgXCJhaS1kaXNjb3VudC1iYW5kLTMtZnJvbVwiOiAxMDAsXG4gICAgXCJhaS1kaXNjb3VudC1iYW5kLTMtcGVyY2VudFwiOiAzMCxcbiAgICBcImFpLWZlZWRiYWNrLWluY2x1ZGVkXCI6IDMsXG4gICAgXCJhaS1mZWVkYmFjay1lYWNoXCI6IDMsXG4gICAgXCJhaS1mZWVkYmFjay1tYXhcIjogMjAsXG4gICAgXCJuaW1ibHktZmVlZGJhY2staW5jbHVkZWRcIjogMyxcbiAgICBcIm5pbWJseS1mZWVkYmFjay1lYWNoXCI6IDMsXG4gICAgXCJuaW1ibHktZmVlZGJhY2stbWF4XCI6IDIwLFxuICAgIFwiY3VzdG9tLWZlZWRiYWNrLWluY2x1ZGVkXCI6IDMsXG4gICAgXCJjdXN0b20tZmVlZGJhY2stZWFjaFwiOiA1LFxuICAgIFwiY3VzdG9tLWZlZWRiYWNrLW1heFwiOiAyMCxcbiAgICBcImFpLXBhY2thZ2VcIjogXCJcIixcbiAgICBcIm5pbWJseS1wYWNrYWdlXCI6IFwiXCIsXG4gICAgXCJjdXN0b20tcGFja2FnZVwiOiBcImdyb3d0aFwiLFxuICAgIFwibm9uZS1wYWNrYWdlXCI6IFwiZ3Jvd3RoXCIsXG4gICAgXCJwbS1wZXJjZW50XCI6IDE1LFxuICAgIFwicG0tbm9uZS1kZXNpZ24tcGVyY2VudFwiOiA1MCxcbiAgICBcImxhbmd1YWdlcy1pbmNsdWRlZFwiOiAxLFxuICAgIFwibGFuZ3VhZ2VzLXNlY29uZFwiOiAxNCxcbiAgICBcImxhbmd1YWdlcy1lYWNoXCI6IDYsXG4gICAgXCJsYW5ndWFnZXMtbWF4XCI6IDYwLFxuICAgIFwibGFuZ3VhZ2VzLWdyb3d0aC1mcm9tXCI6IDIsXG4gICAgXCJsYW5ndWFnZXMtcHJvZmVzc2lvbmFsLWZyb21cIjogNTEsXG4gICAgXCJwYWdlcy1zdGFydFwiOiAyNSxcbiAgICBcInBhZ2VzLW1heFwiOiAyMDAsXG4gICAgXCJwYWdlcy1wcm9mZXNzaW9uYWwtZnJvbVwiOiAzMVxuICB9LFxuICBsaW5rQ29kZXM6IFtcbiAgICB7IGlkOiBcImJsb2ctc2V0dXBzXCIsIGNvZGU6IDEsIG9wdGlvbnM6IFtdIH0sXG4gICAgeyBpZDogXCJibG9nLWxpc3RcIiwgY29kZTogMiwgb3B0aW9uczogW1wiU2ltcGxlXCIsIFwiQWR2YW5jZWRcIl0gfSxcbiAgICB7IGlkOiBcImJsb2ctbGlzdC1jb3VudFwiLCBjb2RlOiAzLCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiYmxvZy1wb3N0XCIsIGNvZGU6IDQsIG9wdGlvbnM6IFtcIlNpbXBsZVwiLCBcIkFkdmFuY2VkXCJdIH0sXG4gICAgeyBpZDogXCJibG9nLXBvc3QtY291bnRcIiwgY29kZTogNSwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcImJsb2ctcmVjZW50XCIsIGNvZGU6IDYsIG9wdGlvbnM6IFtdIH0sXG4gICAgeyBpZDogXCJibG9nLXJlY2VudC1jb3VudFwiLCBjb2RlOiA3LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiY3VzdG9tLWZvcm1zXCIsIGNvZGU6IDgsIG9wdGlvbnM6IFtdIH0sXG4gICAgeyBpZDogXCJzZWFyY2hcIiwgY29kZTogOSwgb3B0aW9uczogW1wiU2ltcGxlXCIsIFwiQWR2YW5jZWRcIl0gfSxcbiAgICB7IGlkOiBcImxhbmRpbmctdGVtcGxhdGVzXCIsIGNvZGU6IDEwLCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiY29udGVudC1ob3Vyc1wiLCBjb2RlOiAxMSwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcIm1pZ3JhdGUtcG9zdHNcIiwgY29kZTogMTIsIG9wdGlvbnM6IFtdIH0sXG4gICAgeyBpZDogXCJtaWdyYXRlLXBhZ2VzXCIsIGNvZGU6IDEzLCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwic3lzdGVtXCIsIGNvZGU6IDE0LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiZXh0ZXJuYWwtZm9ybXNcIiwgY29kZTogMTUsIG9wdGlvbnM6IFtcIkh1YkRCXCIsIFwiRXh0ZXJuYWwgQVBJXCJdIH0sXG4gICAgeyBpZDogXCJodWJkYlwiLCBjb2RlOiAxNiwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcImNybS1zZWN0aW9uXCIsIGNvZGU6IDE3LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiY3JtLWN1c3RvbS1zZWN0aW9uXCIsIGNvZGU6IDE4LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiY29va2llLWJhbm5lclwiLCBjb2RlOiAxOSwgb3B0aW9uczogW10gfSxcbiAgICB7XG4gICAgICBpZDogXCJwcm9kdWN0LWNhdGFsb2d1ZVwiLFxuICAgICAgY29kZTogMjAsXG4gICAgICBvcHRpb25zOiBbXG4gICAgICAgIFwiTW9kdWxlIGJhc2VkXCIsXG4gICAgICAgIFwiRHluYW1pYyBwYWdlczogU2ltcGxlXCIsXG4gICAgICAgIFwiRHluYW1pYyBwYWdlczogRmlsdGVyZWRcIixcbiAgICAgICAgXCJEeW5hbWljIHBhZ2VzOiBNdWx0aS1sZXZlbFwiLFxuICAgICAgICBcIkN1c3RvbVwiXG4gICAgICBdXG4gICAgfSxcbiAgICB7IGlkOiBcImNhdGFsb2d1ZS1jdXN0b21cIiwgY29kZTogMjEsIG9wdGlvbnM6IFtdIH0sXG4gICAge1xuICAgICAgaWQ6IFwiY2F0YWxvZ3VlLWNybVwiLFxuICAgICAgY29kZTogMjIsXG4gICAgICBvcHRpb25zOiBbXG4gICAgICAgIFwiTW9kdWxlIGJhc2VkXCIsXG4gICAgICAgIFwiRHluYW1pYyBwYWdlczogU2ltcGxlXCIsXG4gICAgICAgIFwiRHluYW1pYyBwYWdlczogRmlsdGVyZWRcIixcbiAgICAgICAgXCJEeW5hbWljIHBhZ2VzOiBNdWx0aS1sZXZlbFwiLFxuICAgICAgICBcIkN1c3RvbVwiXG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogXCJjYXRhbG9ndWUtb2JqZWN0c1wiLFxuICAgICAgY29kZTogMjMsXG4gICAgICBvcHRpb25zOiBbXG4gICAgICAgIFwiTW9kdWxlIGJhc2VkXCIsXG4gICAgICAgIFwiRHluYW1pYyBwYWdlczogU2ltcGxlXCIsXG4gICAgICAgIFwiRHluYW1pYyBwYWdlczogRmlsdGVyZWRcIixcbiAgICAgICAgXCJEeW5hbWljIHBhZ2VzOiBNdWx0aS1sZXZlbFwiLFxuICAgICAgICBcIkN1c3RvbVwiXG4gICAgICBdXG4gICAgfSxcbiAgICB7IGlkOiBcImZhdm9yaXRlLXByb2R1Y3RzXCIsIGNvZGU6IDI0LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwicmVsYXRlZC1wcm9kdWN0c1wiLCBjb2RlOiAyNSwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcImN1c3RvbS1pbnRlZ3JhdGlvblwiLCBjb2RlOiAyNiwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcImN1c3RvbS1pbnRlZ3JhdGlvbi1kZXNpZ25cIiwgY29kZTogMjcsIG9wdGlvbnM6IFtdIH0sXG4gICAgeyBpZDogXCJtZW1iZXJzaGlwXCIsIGNvZGU6IDI4LCBvcHRpb25zOiBbXCJJbnZpdGF0aW9uXCIsIFwiU2VsZi1yZWdpc3RyYXRpb25cIiwgXCJTU09cIl0gfSxcbiAgICB7IGlkOiBcIm1lbWJlcnNoaXAtZ3JvdXBzXCIsIGNvZGU6IDI5LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwibWVtYmVyc2hpcC1zb2NpYWxcIiwgY29kZTogMzAsIG9wdGlvbnM6IFtdIH0sXG4gICAgeyBpZDogXCJtZW1iZXJzaGlwLWFyZWFcIiwgY29kZTogMzEsIG9wdGlvbnM6IFtdIH0sXG4gICAgeyBpZDogXCJtZW1iZXJzaGlwLWFyZWEtZGVzaWduXCIsIGNvZGU6IDMyLCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiYWktZGVzaWduXCIsIGNvZGU6IDMzLCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiYWktZmVlZGJhY2tcIiwgY29kZTogMzQsIG9wdGlvbnM6IFtdIH0sXG4gICAgeyBpZDogXCJuaW1ibHktZGVzaWduXCIsIGNvZGU6IDM1LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwibmltYmx5LWZlZWRiYWNrXCIsIGNvZGU6IDM2LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwiY3VzdG9tLWRlc2lnblwiLCBjb2RlOiAzNywgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcImN1c3RvbS1mZWVkYmFja1wiLCBjb2RlOiAzOCwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcIm5vLWRlc2lnblwiLCBjb2RlOiAzOSwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcImxhbmd1YWdlc1wiLCBjb2RlOiA0MCwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcInRlbXBsYXRlc1wiLCBjb2RlOiA0MSwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcInNlY3Rpb25zXCIsIGNvZGU6IDQyLCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwibWVudVwiLCBjb2RlOiA0Mywgb3B0aW9uczogW1wiU2ltcGxlXCIsIFwiQWR2YW5jZWRcIl0gfSxcbiAgICB7IGlkOiBcImhlYWRlclwiLCBjb2RlOiA0NCwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcImZvb3RlclwiLCBjb2RlOiA0NSwgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcInNldHVwXCIsIGNvZGU6IDQ2LCBvcHRpb25zOiBbXSB9LFxuICAgIHsgaWQ6IFwia2lja29mZlwiLCBjb2RlOiA0Nywgb3B0aW9uczogW10gfSxcbiAgICB7IGlkOiBcInRyYWluaW5nXCIsIGNvZGU6IDQ4LCBvcHRpb25zOiBbXSB9XG4gIF0sXG4gIGNhbGNFc3RpbWF0ZXM6IFtcbiAgICB7IHRpdGxlOiBcIlN0YXJ0aW5nIGVzdGltYXRlXCIsIGxpbms6IFwiRUxZclNcIiB9LFxuICAgIHsgdGl0bGU6IFwiQmxvZ1wiLCBsaW5rOiBcInFMSUswUHI0XCIgfSxcbiAgICB7IHRpdGxlOiBcIkJsb2csIEZvcm1zIGFuZCBTZWFyY2hcIiwgbGluazogXCJicllyUVZxX3dcIiB9LFxuICAgIHsgdGl0bGU6IFwiQWR2YW5jZWQgQmxvZywgU2VhcmNoIGFuZCBNZW51XCIsIGxpbms6IFwiV3JJRUZRVnE2VklcIiB9LFxuICAgIHsgdGl0bGU6IFwiUHJvZHVjdHNcIiwgbGluazogXCIycktFbFVWcEtMSnBXbmdcIiB9XG4gIF1cbn07XG5cbi8vIHNyYy9odWJzcG90L25hbWVzLnRzXG52YXIgZGVhbFByb3BzID0ge1xuICBsaW5rOiBcImVzdGltYXRlX2xpbmtcIixcbiAgcmF0ZTogXCJlc3RpbWF0ZV9ob3VybHlfcmF0ZVwiLFxuICBleHRyYTogXCJlc3RpbWF0ZV9leHRyYV9kaXNjb3VudFwiLFxuICBzdGF0dXM6IFwiZXN0aW1hdGVfc3RhdHVzXCIsXG4gIGhvdXJzOiBcImVzdGltYXRlX2hvdXJzXCIsXG4gIHBhY2thZ2U6IFwiZXN0aW1hdGVfcGFja2FnZVwiLFxuICBxdW90ZUlkOiBcImVzdGltYXRlX3F1b3RlX2lkXCIsXG4gIGxpbmVJZHM6IFwiZXN0aW1hdGVfbGluZV9pZHNcIlxufTtcbnZhciBkZWFsUHJvcERlZnMgPSBbXG4gIHtcbiAgICBuYW1lOiBkZWFsUHJvcHMubGluayxcbiAgICBsYWJlbDogXCJFc3RpbWF0ZSBsaW5rXCIsXG4gICAgdHlwZTogXCJzdHJpbmdcIixcbiAgICBmaWVsZFR5cGU6IFwidGV4dFwiLFxuICAgIGRlc2NyaXB0aW9uOiBcIlRoZSB3ZWJzaXRlIGVzdGltYXRvcidzIHNoYXJlIGxpbmsuIFNhdmVkIGJ5IHRoZSBXZWJzaXRlIGVzdGltYXRlIGNhcmRzLlwiXG4gIH0sXG4gIHtcbiAgICBuYW1lOiBkZWFsUHJvcHMucmF0ZSxcbiAgICBsYWJlbDogXCJIb3VybHkgcmF0ZVwiLFxuICAgIHR5cGU6IFwibnVtYmVyXCIsXG4gICAgZmllbGRUeXBlOiBcIm51bWJlclwiLFxuICAgIG51bWJlckRpc3BsYXlIaW50OiBcImN1cnJlbmN5XCIsXG4gICAgZGVzY3JpcHRpb246IFwiVGhlIHByaWNlIG9mIG9uZSBob3VyIGluIHRoZSBlc3RpbWF0ZSdzIHF1b3RlLCBpbiB0aGUgZGVhbCdzIGN1cnJlbmN5LlwiXG4gIH0sXG4gIHtcbiAgICBuYW1lOiBkZWFsUHJvcHMuZXh0cmEsXG4gICAgbGFiZWw6IFwiRXh0cmEgZGlzY291bnQgJVwiLFxuICAgIHR5cGU6IFwibnVtYmVyXCIsXG4gICAgZmllbGRUeXBlOiBcIm51bWJlclwiLFxuICAgIGRlc2NyaXB0aW9uOiBcIkFkZGVkIHRvIHRoZSBBSSBkZXNpZ24gZGlzY291bnQgb24gZXZlcnkgbGluZSBvZiB0aGUgZXN0aW1hdGUncyBxdW90ZS5cIlxuICB9LFxuICB7XG4gICAgbmFtZTogZGVhbFByb3BzLnN0YXR1cyxcbiAgICBsYWJlbDogXCJFc3RpbWF0ZSBzdGF0dXNcIixcbiAgICB0eXBlOiBcInN0cmluZ1wiLFxuICAgIGZpZWxkVHlwZTogXCJ0ZXh0YXJlYVwiLFxuICAgIGRlc2NyaXB0aW9uOiBcIldoYXQgdGhlIGxhc3Qgc2F2ZSBvciBxdW90ZSBvZiB0aGUgZXN0aW1hdGUgZGlkLlwiXG4gIH0sXG4gIHtcbiAgICBuYW1lOiBkZWFsUHJvcHMuaG91cnMsXG4gICAgbGFiZWw6IFwiRXN0aW1hdGUgaG91cnNcIixcbiAgICB0eXBlOiBcIm51bWJlclwiLFxuICAgIGZpZWxkVHlwZTogXCJudW1iZXJcIixcbiAgICBudW1iZXJEaXNwbGF5SGludDogXCJ1bmZvcm1hdHRlZFwiLFxuICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBlc3RpbWF0ZSdzIGhvdXJzIGFmdGVyIHRoZSBBSSBkZXNpZ24gZGlzY291bnQuXCJcbiAgfSxcbiAge1xuICAgIG5hbWU6IGRlYWxQcm9wcy5wYWNrYWdlLFxuICAgIGxhYmVsOiBcIkVzdGltYXRlIHBhY2thZ2VcIixcbiAgICB0eXBlOiBcInN0cmluZ1wiLFxuICAgIGZpZWxkVHlwZTogXCJ0ZXh0XCIsXG4gICAgZGVzY3JpcHRpb246IFwiRXNzZW50aWFsLCBHcm93dGggb3IgUGxhdGZvcm0uXCJcbiAgfSxcbiAge1xuICAgIG5hbWU6IGRlYWxQcm9wcy5xdW90ZUlkLFxuICAgIGxhYmVsOiBcIkVzdGltYXRlIHF1b3RlIElEXCIsXG4gICAgdHlwZTogXCJzdHJpbmdcIixcbiAgICBmaWVsZFR5cGU6IFwidGV4dFwiLFxuICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBsYXN0IGRyYWZ0IHF1b3RlIHRoZSBXZWJzaXRlIGVzdGltYXRlIGFwcCBtYWRlLlwiXG4gIH0sXG4gIHtcbiAgICBuYW1lOiBkZWFsUHJvcHMubGluZUlkcyxcbiAgICBsYWJlbDogXCJFc3RpbWF0ZSBsaW5lIGl0ZW0gSURzXCIsXG4gICAgdHlwZTogXCJzdHJpbmdcIixcbiAgICBmaWVsZFR5cGU6IFwidGV4dGFyZWFcIixcbiAgICBkZXNjcmlwdGlvbjogXCJUaGUgZGVhbCdzIGxpbmUgaXRlbXMgdGhlIFdlYnNpdGUgZXN0aW1hdGUgYXBwIG1hZGUuIERvbid0IGVkaXQuXCJcbiAgfVxuXTtcbnZhciB3aW5kb3dQYXJhbXMgPSB7XG4gIHNlc3Npb246IFwiZGVhbC1zYXZlXCIsXG4gIGRlYWw6IFwiZGVhbFwiLFxuICBwb3J0YWw6IFwicG9ydGFsXCIsXG4gIGZvcm06IFwiZm9ybVwiXG59O1xudmFyIGh1YnNwb3RQcm9wcyA9IHtcbiAgZGVhbE5hbWU6IFwiZGVhbG5hbWVcIixcbiAgY3VycmVuY3k6IFwiZGVhbF9jdXJyZW5jeV9jb2RlXCIsXG4gIGxpbmVOYW1lOiBcIm5hbWVcIixcbiAgcXVhbnRpdHk6IFwicXVhbnRpdHlcIixcbiAgcHJpY2U6IFwicHJpY2VcIixcbiAgZGlzY291bnRQZXJjZW50OiBcImhzX2Rpc2NvdW50X3BlcmNlbnRhZ2VcIixcbiAgZGlzY291bnRBbW91bnQ6IFwiZGlzY291bnRcIixcbiAgcG9zaXRpb246IFwiaHNfcG9zaXRpb25fb25fcXVvdGVcIixcbiAgbGluZUN1cnJlbmN5OiBcImhzX2xpbmVfaXRlbV9jdXJyZW5jeV9jb2RlXCJcbn07XG52YXIgY29waWVkTGluZVByb3BzID0gW1xuICBodWJzcG90UHJvcHMubGluZU5hbWUsXG4gIGh1YnNwb3RQcm9wcy5xdWFudGl0eSxcbiAgaHVic3BvdFByb3BzLnByaWNlLFxuICBodWJzcG90UHJvcHMuZGlzY291bnRQZXJjZW50LFxuICBodWJzcG90UHJvcHMuZGlzY291bnRBbW91bnQsXG4gIFwiZGVzY3JpcHRpb25cIixcbiAgXCJoc19za3VcIixcbiAgXCJoc19wcm9kdWN0X2lkXCIsXG4gIFwiaHNfdGF4X3JhdGVfZ3JvdXBfaWRcIixcbiAgXCJyZWN1cnJpbmdiaWxsaW5nZnJlcXVlbmN5XCIsXG4gIFwiaHNfcmVjdXJyaW5nX2JpbGxpbmdfcGVyaW9kXCJcbl07XG52YXIgcXVvdGVEYXlzID0gMzA7XG52YXIgc3RhdHVzU3RhcnRzID0ge1xuICBzYXZlZDogXCJFc3RpbWF0ZSBzYXZlZFwiLFxuICBxdW90ZWQ6IFwiRHJhZnQgcXVvdGUgbWFkZVwiLFxuICBub3REb25lOiBcIk5vdCBkb25lXCJcbn07XG5mdW5jdGlvbiBkaXNjb3VudE5vdGUoYWksIGV4dHJhKSB7XG4gIGlmIChhaSA+IDAgJiYgZXh0cmEgPiAwKVxuICAgIHJldHVybiBgRGlzY291bnQgb24gZXZlcnkgbGluZSBhYm92ZTogJHthaX0lIEFJIGRlc2lnbiArICR7ZXh0cmF9JSBleHRyYWA7XG4gIGlmIChhaSA+IDApXG4gICAgcmV0dXJuIGBBSSBkZXNpZ24gZGlzY291bnQ6ICR7YWl9JSBvbiBldmVyeSBsaW5lIGFib3ZlYDtcbiAgaWYgKGV4dHJhID4gMClcbiAgICByZXR1cm4gYEV4dHJhIGRpc2NvdW50OiAke2V4dHJhfSUgb24gZXZlcnkgbGluZSBhYm92ZWA7XG4gIHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gZWRpdGlvbk5vdGUocHJvZHVjdCkge1xuICByZXR1cm4gYE5lZWRzIEh1YlNwb3QgJHtwcm9kdWN0fTogcGFpZCB0byBIdWJTcG90LCBub3QgaW4gdGhpcyBwcmljZWA7XG59XG4vLyBzcmMvaG91cnMuY3N2XG52YXIgaG91cnNfZGVmYXVsdCA9IGBpZCxpdGVtLG9wdGlvbixoZWxwLGFpLWRlc2lnbixhaS1idWlsZCxuaW1ibHktZGVzaWduLG5pbWJseS1idWlsZCxjdXN0b20tZGVzaWduLGN1c3RvbS1idWlsZCxwYWNrYWdlXG50ZW1wbGF0ZXMsUGFnZSB0ZW1wbGF0ZXMsLHtidWlsZH1oIGVhY2ggdG8gYnVpbGQsMSwxLDIsMiw0LDMsZ3Jvd3RoIGZyb20gNVxuc2VjdGlvbnMsU2VjdGlvbnMsLFwiSGVybywgY2FyZHMsIHF1b3RlLCBGQVEgYW5kIG1vcmUuIHtidWlsZH1oIGVhY2hcIiwxLDEsMiwyLDQsMyxncm93dGggZnJvbSAxMVxubWVudSxNZW51LFNpbXBsZSxcIk9uZSBsZXZlbCwgdG91Y2gtZnJpZW5kbHkgb24gbW9iaWxlXCIsMSwxLDIsMiwzLDMsXG5tZW51LE1lbnUsQWR2YW5jZWQsXCJNdWx0aS1sZXZlbCBtZWdhIG1lbnUsIHRvdWNoLWZyaWVuZGx5IG9uIG1vYmlsZVwiLDMsNCw0LDYsOCwxMixncm93dGhcbmhlYWRlcixHbG9iYWwgaGVhZGVyLCxcIkxvZ28sIG5hdmlnYXRpb24gYW5kIGJ1dHRvbnNcIiwxLDEsMSwxLDIsMixcbmZvb3RlcixHbG9iYWwgZm9vdGVyLCxcIkxpbmtzLCBjb250YWN0IGFuZCBsZWdhbFwiLDEsMSwyLDIsMywzLFxuc2V0dXAsU2V0dXAgYW5kIGxhdW5jaCwsXCJEZXBsb3ksIGdvLWxpdmUgY2hlY2tzLCBoYW5kb3ZlciwgRE5TXCIsMiwxMCwyLDEwLDQsMTIsXG5raWNrb2ZmLEtpY2stb2ZmIG1lZXRpbmcsLFwiU3RhcnRzIHRoZSBwcm9qZWN0IHdpdGggdGhlIGNsaWVudDogZ29hbHMsIHNjb3BlIGFuZCBwbGFuXCIsLDMsLDMsLDMsXG50cmFpbmluZyxUcmFpbmluZywsXCJUcmFpbmluZyBmb3IgdGhlIGNsaWVudCdzIGVkaXRvcnMsIHtidWlsZH1oIGEgc2Vzc2lvblwiLCwyLCwyLCwyLFxuYmxvZy1zZXR1cHMsQmxvZ3MsLFdpdGggbGlzdCBhbmQgcG9zdCB0ZW1wbGF0ZXMsMCwwLDAsMCwwLDAsZ3Jvd3RoIGZyb20gMlxuYmxvZy1saXN0LExpc3QgdGVtcGxhdGUsU2ltcGxlLExpc3Qgd2l0aCBwYWdpbmF0aW9uLDEsMSwyLDIsNCw0LFxuYmxvZy1saXN0LExpc3QgdGVtcGxhdGUsQWR2YW5jZWQsXCJHcmlkLCBmYXZvcml0ZXMsIGZpbHRlcnMsIHBhZ2luZ1wiLDIsMiwzLDMsNiw2LGdyb3d0aFxuYmxvZy1wb3N0LFBvc3QgdGVtcGxhdGUsU2ltcGxlLFN0YW5kYXJkIHBvc3QgdGVtcGxhdGUsMSwxLDIsMiw0LDQsXG5ibG9nLXBvc3QsUG9zdCB0ZW1wbGF0ZSxBZHZhbmNlZCxcIlNpbXBsZSwgcGx1cyByZWxhdGVkIHBvc3RzXCIsMiwyLDMsMyw2LDYsZ3Jvd3RoXG5ibG9nLXJlY2VudCxSZWNlbnQgYmxvZyBwb3N0cywsTGlzdHMgdGhlIGxhdGVzdCBwb3N0cywxLDEsMiwyLDMsMyxcbmN1c3RvbS1mb3JtcyxDdXN0b20gZm9ybXMsLFwiSHViU3BvdCBmb3JtIHdpdGggY3VzdG9tIHN0eWxpbmcsIGZhc3RlciBsb2FkaW5nLiB7YnVpbGR9aCBlYWNoXCIsMSwyLDIsMyw0LDQsXG5zZWFyY2gsU2VhcmNoLFNpbXBsZSxTZWFyY2ggZmllbGQgYW5kIHJlc3VsdHMgcGFnZSwxLDEsMiwyLDQsMyxcbnNlYXJjaCxTZWFyY2gsQWR2YW5jZWQsXCJEaWFsb2cgd2l0aCBmYXZvcml0ZXMsIHN1Z2dlc3Rpb25zLCByZXN1bHRzIHBhZ2VcIiwyLDIsMywzLDYsNCxncm93dGhcbmxhbmRpbmctdGVtcGxhdGVzLExhbmRpbmcgdGVtcGxhdGVzLCx7YnVpbGR9aCBlYWNoIHRvIGJ1aWxkLDEsMSwzLDMsNSw1LGdyb3d0aCBmcm9tIDNcbmNvbnRlbnQtaG91cnMsQ29udGVudCwsRXN0aW1hdGUgZm9yIGNvbnRlbnQgd29yaywsLCwsLCxcbm1pZ3JhdGUtcG9zdHMsQmxvZyBpbXBvcnQsLEltcG9ydGluZyB0aGUgb2xkIGJsb2cncyBwb3N0cywsLCwsLCxcbm1pZ3JhdGUtcGFnZXMsUGFnZSBtaWdyYXRpb24sLE1vdmluZyB0aGUgb2xkIHNpdGUncyBwYWdlcywsLCwsLCxcbnN5c3RlbSxDdXN0b20gc3lzdGVtIHRlbXBsYXRlcywsQ3VzdG9tIGVycm9yIGFuZCBzdWJzY3JpcHRpb24gcGFnZXMsMiwyLDMsMyw1LDUsZ3Jvd3RoXG5leHRlcm5hbC1mb3JtcyxGb3JtcyB3aXRoIGV4dGVybmFsIGRhdGEsSHViREIsXCJBIGN1c3RvbSBmb3JtIGZpbGxlZCBmcm9tIEh1YkRCLCBvciBmcm9tIGFuIGV4dGVybmFsIEFQSSB0aHJvdWdoIGEgc2VydmVybGVzcyBmdW5jdGlvblwiLDAsMCwwLDAsMCwwLGdyb3d0aFxuZXh0ZXJuYWwtZm9ybXMsRm9ybXMgd2l0aCBleHRlcm5hbCBkYXRhLEV4dGVybmFsIEFQSSwsMCwwLDAsMCwwLDAsZ3Jvd3RoXG5odWJkYixIdWJEQiBzZWN0aW9uLCxcIkxpYnJhcnksIGRpcmVjdG9yeSwgZmlsdGVyYWJsZSBsaXN0XCIsMywzLDUsNSw4LDEyLGdyb3d0aFxuY3JtLXNlY3Rpb24sQ1JNIE9iamVjdCBzZWN0aW9uLCwsMCwwLDAsMCwwLDAsZ3Jvd3RoXG5jcm0tY3VzdG9tLXNlY3Rpb24sQ3VzdG9tIE9iamVjdCBzZWN0aW9uLCwsMCwwLDAsMCwwLDAsZ3Jvd3RoXG5jb29raWUtYmFubmVyLEN1c3RvbSBjb29raWUgYmFubmVyLCxcIkEgY29va2llIGJhbm5lciBidWlsdCB0byB0aGUgc2l0ZSdzIGRlc2lnbiwgaW5zdGVhZCBvZiBIdWJTcG90J3NcIiwzLDUsNCw1LDYsNixncm93dGhcbnByb2R1Y3QtY2F0YWxvZ3VlLEh1YkRCLE1vZHVsZSBiYXNlZCxcIk9uZSBwcm9kdWN0IHdpdGggc3ViLWxldmVscywgbm8gbGlzdGluZyBwYWdlXCIsNiw4LDE0LDE2LDI4LDMyLHBsYXRmb3JtXG5wcm9kdWN0LWNhdGFsb2d1ZSxIdWJEQixEeW5hbWljIHBhZ2VzOiBTaW1wbGUsXCJMaXN0aW5nIHBhZ2UsIHBhZ2luYXRpb24sIHByb2R1Y3QgZGV0YWlsIHBhZ2VzXCIsNCw2LDEwLDEyLDIwLDI2LHBsYXRmb3JtXG5wcm9kdWN0LWNhdGFsb2d1ZSxIdWJEQixEeW5hbWljIHBhZ2VzOiBGaWx0ZXJlZCxcIlNpbXBsZSwgcGx1cyBmaWx0ZXJzIGFuZCBzb3J0aW5nXCIsNiw4LDE0LDE2LDI4LDM0LHBsYXRmb3JtXG5wcm9kdWN0LWNhdGFsb2d1ZSxIdWJEQixEeW5hbWljIHBhZ2VzOiBNdWx0aS1sZXZlbCxcIkZpbHRlcmVkLCBwbHVzIFNFTyBjYXRlZ29yeSBwYWdlcywgYnJlYWRjcnVtYnNcIiwxMCwxNCwyMCwyNCwzNiw0OCxwbGF0Zm9ybVxucHJvZHVjdC1jYXRhbG9ndWUsSHViREIsQ3VzdG9tLEhvdXJzIGVudGVyZWQgYnkgaGFuZCwsLCwsLCxwbGF0Zm9ybVxuY2F0YWxvZ3VlLWN1c3RvbSxDdXN0b20gY2F0YWxvZ3VlLCwsLCwsLCwsXG5jYXRhbG9ndWUtY3JtLENSTSBPYmplY3QsTW9kdWxlIGJhc2VkLFwiT25lIHByb2R1Y3Qgd2l0aCBzdWItbGV2ZWxzLCBubyBsaXN0aW5nIHBhZ2VcIiwwLDAsMCwwLDAsMCxwbGF0Zm9ybVxuY2F0YWxvZ3VlLWNybSxDUk0gT2JqZWN0LER5bmFtaWMgcGFnZXM6IFNpbXBsZSxcIkxpc3RpbmcgcGFnZSwgcGFnaW5hdGlvbiwgcHJvZHVjdCBkZXRhaWwgcGFnZXNcIiwwLDAsMCwwLDAsMCxwbGF0Zm9ybVxuY2F0YWxvZ3VlLWNybSxDUk0gT2JqZWN0LER5bmFtaWMgcGFnZXM6IEZpbHRlcmVkLFwiU2ltcGxlLCBwbHVzIGZpbHRlcnMgYW5kIHNvcnRpbmdcIiwwLDAsMCwwLDAsMCxwbGF0Zm9ybVxuY2F0YWxvZ3VlLWNybSxDUk0gT2JqZWN0LER5bmFtaWMgcGFnZXM6IE11bHRpLWxldmVsLFwiRmlsdGVyZWQsIHBsdXMgU0VPIGNhdGVnb3J5IHBhZ2VzLCBicmVhZGNydW1ic1wiLDAsMCwwLDAsMCwwLHBsYXRmb3JtXG5jYXRhbG9ndWUtY3JtLENSTSBPYmplY3QsQ3VzdG9tLEhvdXJzIGVudGVyZWQgYnkgaGFuZCwsLCwsLCxwbGF0Zm9ybVxuY2F0YWxvZ3VlLW9iamVjdHMsQ3VzdG9tIE9iamVjdCxNb2R1bGUgYmFzZWQsXCJPbmUgcHJvZHVjdCB3aXRoIHN1Yi1sZXZlbHMsIG5vIGxpc3RpbmcgcGFnZVwiLDAsMCwwLDAsMCwwLHBsYXRmb3JtXG5jYXRhbG9ndWUtb2JqZWN0cyxDdXN0b20gT2JqZWN0LER5bmFtaWMgcGFnZXM6IFNpbXBsZSxcIkxpc3RpbmcgcGFnZSwgcGFnaW5hdGlvbiwgcHJvZHVjdCBkZXRhaWwgcGFnZXNcIiwwLDAsMCwwLDAsMCxwbGF0Zm9ybVxuY2F0YWxvZ3VlLW9iamVjdHMsQ3VzdG9tIE9iamVjdCxEeW5hbWljIHBhZ2VzOiBGaWx0ZXJlZCxcIlNpbXBsZSwgcGx1cyBmaWx0ZXJzIGFuZCBzb3J0aW5nXCIsMCwwLDAsMCwwLDAscGxhdGZvcm1cbmNhdGFsb2d1ZS1vYmplY3RzLEN1c3RvbSBPYmplY3QsRHluYW1pYyBwYWdlczogTXVsdGktbGV2ZWwsXCJGaWx0ZXJlZCwgcGx1cyBTRU8gY2F0ZWdvcnkgcGFnZXMsIGJyZWFkY3J1bWJzXCIsMCwwLDAsMCwwLDAscGxhdGZvcm1cbmNhdGFsb2d1ZS1vYmplY3RzLEN1c3RvbSBPYmplY3QsQ3VzdG9tLEhvdXJzIGVudGVyZWQgYnkgaGFuZCwsLCwsLCxwbGF0Zm9ybVxuZmF2b3JpdGUtcHJvZHVjdHMsRmF2b3JpdGUgcHJvZHVjdHMsLFNlY3Rpb24gb24gYSBzdGF0aWMgcGFnZSwzLDMsNCw0LDgsOCxwbGF0Zm9ybVxucmVsYXRlZC1wcm9kdWN0cyxSZWxhdGVkIHByb2R1Y3RzLCxPbiB0aGUgcHJvZHVjdCBkZXRhaWwgcGFnZSwzLDMsNCw0LDgsOCxwbGF0Zm9ybVxuY3VzdG9tLWludGVncmF0aW9uLEN1c3RvbSBpbnRlZ3JhdGlvbiwsXCJBIGNvbm5lY3Rpb24gdG8gYW5vdGhlciBzeXN0ZW0sIHdpdGggaXRzIGJ1aWxkIGFuZCBkZXNpZ24gaG91cnMgZW50ZXJlZFwiLCwsLCwsLHBsYXRmb3JtXG5tZW1iZXJzaGlwLE1lbWJlcnNoaXBzLEludml0YXRpb24sXCJNZW1iZXJzIGFyZSBpbnZpdGVkIGJ5IGVtYWlsIGFuZCBzZXQgYSBwYXNzd29yZC4gVGhlIHRoZW1lJ3Mgc2lnbi1pbiwgcGFzc3dvcmQgYW5kIGFjY2VzcyBwYWdlcywgYW5kIHRoZSBlbWFpbHMgaW4gdGhlIHNpdGUncyBzdHlsZVwiLDAsMCwwLDAsMCwwLHBsYXRmb3JtXG5tZW1iZXJzaGlwLE1lbWJlcnNoaXBzLFNlbGYtcmVnaXN0cmF0aW9uLFwiVmlzaXRvcnMgc2lnbiB1cCB0aGVtc2VsdmVzIGFuZCBjb25maXJtIHRoZWlyIGVtYWlsLiBJbnZpdGF0aW9uJ3MgcGFnZXMsIHBsdXMgc2lnbi11cCwgdmVyaWZpY2F0aW9uIGFuZCBjb25zZW50XCIsMCwwLDAsMCwwLDAscGxhdGZvcm1cbm1lbWJlcnNoaXAsTWVtYmVyc2hpcHMsU1NPLFwiTWVtYmVycyBzaWduIGluIHdpdGggdGhlIGNsaWVudCdzIGlkZW50aXR5IHByb3ZpZGVyIChTQU1MIG9yIE9wZW5JRCBDb25uZWN0KSwgc2V0IHVwIHdpdGggdGhlaXIgSVQuIEl0IHJ1bnMgdGhlIHNpZ24taW4gcGFnZXMgYW5kIGVtYWlsc1wiLDAsMCwwLDAsMCwwLHBsYXRmb3JtXG5tZW1iZXJzaGlwLWdyb3VwcyxBY2Nlc3MgZ3JvdXBzLCxcIldobyBzZWVzIHdoYXQ6IGEgbGlzdCBvciBmaWx0ZXIsIHRoZSBjb250ZW50IGl0IG9wZW5zLCBhIHRlc3QgYXMgYSBtZW1iZXIuIHtidWlsZH1oIGVhY2hcIiwwLDAsMCwwLDAsMCxwbGF0Zm9ybVxubWVtYmVyc2hpcC1zb2NpYWwsU29jaWFsIHNpZ24taW4sLEdvb2dsZSBvciBNaWNyb3NvZnQgb24gdGhlIHNpZ24taW4gcGFnZS4gVGhlIGNsaWVudCBnaXZlcyB0aGUgYXBwIGtleXMsMCwwLDAsMCwwLDAscGxhdGZvcm1cbm1lbWJlcnNoaXAtYXJlYSxNZW1iZXIgYXJlYSwsXCJQYWdlcyB3aXRoIHRoZSBtZW1iZXIncyBvd24gQ1JNIGRhdGEsIHN1Y2ggYXMgdGhlaXIgY29tcGFueSwgZGVhbHMgb3IgdGlja2V0c1wiLCwsLCwsLHBsYXRmb3JtXG5gO1xuXG4vLyBzcmMvdGFibGUudHNcbnZhciBkZXNpZ25LaW5kcyA9IFtcImFpXCIsIFwibmltYmx5XCIsIFwiY3VzdG9tXCJdO1xuZnVuY3Rpb24gYnVpbGRLaW5kKGNob2ljZSkge1xuICByZXR1cm4gY2hvaWNlID09PSBcIm5vbmVcIiA/IFwiY3VzdG9tXCIgOiBjaG9pY2U7XG59XG52YXIgbGl2ZUhvdXJzVGV4dCA9IGhvdXJzX2RlZmF1bHQ7XG5mdW5jdGlvbiBwYXJzZUNzdih0ZXh0KSB7XG4gIGNvbnN0IHJvd3MgPSBbXTtcbiAgbGV0IHJvdyA9IFtdO1xuICBsZXQgZmllbGQgPSBcIlwiO1xuICBsZXQgcXVvdGVkID0gZmFsc2U7XG4gIGxldCB3YXNRdW90ZWQgPSBmYWxzZTtcbiAgY29uc3QgZW5kRmllbGQgPSAoKSA9PiB7XG4gICAgcm93LnB1c2goZmllbGQpO1xuICAgIGZpZWxkID0gXCJcIjtcbiAgICB3YXNRdW90ZWQgPSBmYWxzZTtcbiAgfTtcbiAgY29uc3QgZW5kUm93ID0gKCkgPT4ge1xuICAgIGVuZEZpZWxkKCk7XG4gICAgaWYgKHJvdy5zb21lKChjZWxsKSA9PiBjZWxsICE9PSBcIlwiKSlcbiAgICAgIHJvd3MucHVzaChyb3cpO1xuICAgIHJvdyA9IFtdO1xuICB9O1xuICBjb25zdCBzdGFydCA9IHRleHQuc3RhcnRzV2l0aChcIlxcdUZFRkZcIikgPyAxIDogMDtcbiAgZm9yIChsZXQgaW5kZXggPSBzdGFydDtpbmRleCA8IHRleHQubGVuZ3RoOyBpbmRleCArPSAxKSB7XG4gICAgY29uc3QgY2hhciA9IHRleHRbaW5kZXhdO1xuICAgIGlmIChxdW90ZWQpIHtcbiAgICAgIGlmIChjaGFyICE9PSAnXCInKVxuICAgICAgICBmaWVsZCArPSBjaGFyO1xuICAgICAgZWxzZSBpZiAodGV4dFtpbmRleCArIDFdID09PSAnXCInKSB7XG4gICAgICAgIGZpZWxkICs9ICdcIic7XG4gICAgICAgIGluZGV4ICs9IDE7XG4gICAgICB9IGVsc2VcbiAgICAgICAgcXVvdGVkID0gZmFsc2U7XG4gICAgfSBlbHNlIGlmIChjaGFyID09PSAnXCInICYmIGZpZWxkID09PSBcIlwiICYmICF3YXNRdW90ZWQpIHtcbiAgICAgIHF1b3RlZCA9IHRydWU7XG4gICAgICB3YXNRdW90ZWQgPSB0cnVlO1xuICAgIH0gZWxzZSBpZiAoY2hhciA9PT0gXCIsXCIpXG4gICAgICBlbmRGaWVsZCgpO1xuICAgIGVsc2UgaWYgKGNoYXIgPT09IGBcbmApXG4gICAgICBlbmRSb3coKTtcbiAgICBlbHNlIGlmIChjaGFyICE9PSBcIlxcclwiKVxuICAgICAgZmllbGQgKz0gY2hhcjtcbiAgfVxuICBpZiAocXVvdGVkKVxuICAgIHRocm93IG5ldyBFcnJvcihcIlRoZSB0YWJsZSBoYXMgYSBxdW90ZSB0aGF0IG5ldmVyIGNsb3Nlc1wiKTtcbiAgaWYgKGZpZWxkICE9PSBcIlwiIHx8IHJvdy5sZW5ndGggPiAwKVxuICAgIGVuZFJvdygpO1xuICByZXR1cm4gcm93cztcbn1cbmZ1bmN0aW9uIHJlYWRUYWJsZSh0ZXh0LCBuYW1lcywgd2hhdCkge1xuICBjb25zdCBbaGVhZCwgLi4uYm9keV0gPSBwYXJzZUNzdih0ZXh0KTtcbiAgaWYgKCFoZWFkKVxuICAgIHRocm93IG5ldyBFcnJvcihgJHt3aGF0fSBpcyBlbXB0eWApO1xuICBpZiAoaGVhZC5sZW5ndGggIT09IG5hbWVzLmxlbmd0aCB8fCBoZWFkLnNvbWUoKG5hbWUsIGluZGV4KSA9PiBuYW1lLnRyaW0oKSAhPT0gbmFtZXNbaW5kZXhdKSkge1xuICAgIHRocm93IG5ldyBFcnJvcihgJHt3aGF0fSdzIGNvbHVtbnMgbXVzdCBiZTogJHtuYW1lcy5qb2luKFwiLCBcIil9YCk7XG4gIH1cbiAgcmV0dXJuIGJvZHkubWFwKChjZWxscywgaW5kZXgpID0+IHtcbiAgICBpZiAoY2VsbHMubGVuZ3RoID4gbmFtZXMubGVuZ3RoKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYCR7d2hhdH0sIGxpbmUgJHtpbmRleCArIDJ9ICgke2NlbGxzWzBdfSkgaGFzICR7Y2VsbHMubGVuZ3RofSBjZWxscywgbm90ICR7bmFtZXMubGVuZ3RofWApO1xuICAgIH1cbiAgICBjb25zdCByb3cgPSB7fTtcbiAgICBuYW1lcy5mb3JFYWNoKChuYW1lLCBhdCkgPT4ge1xuICAgICAgcm93W25hbWVdID0gKGNlbGxzW2F0XSA/PyBcIlwiKS50cmltKCk7XG4gICAgfSk7XG4gICAgcmV0dXJuIHJvdztcbiAgfSk7XG59XG52YXIgcnVsZU5hbWVzID0gW1xuICBcImFpLXZhcmlhbnRzLWluY2x1ZGVkXCIsXG4gIFwiYWktdmFyaWFudHMtbWF4XCIsXG4gIFwiYWktdmFyaWFudC1wZXJjZW50XCIsXG4gIFwiYWktZGlzY291bnQtcGVyY2VudFwiLFxuICBcImFpLWRpc2NvdW50LWJhbmQtMi1mcm9tXCIsXG4gIFwiYWktZGlzY291bnQtYmFuZC0yLXBlcmNlbnRcIixcbiAgXCJhaS1kaXNjb3VudC1iYW5kLTMtZnJvbVwiLFxuICBcImFpLWRpc2NvdW50LWJhbmQtMy1wZXJjZW50XCIsXG4gIFwiYWktZmVlZGJhY2staW5jbHVkZWRcIixcbiAgXCJhaS1mZWVkYmFjay1lYWNoXCIsXG4gIFwiYWktZmVlZGJhY2stbWF4XCIsXG4gIFwibmltYmx5LWZlZWRiYWNrLWluY2x1ZGVkXCIsXG4gIFwibmltYmx5LWZlZWRiYWNrLWVhY2hcIixcbiAgXCJuaW1ibHktZmVlZGJhY2stbWF4XCIsXG4gIFwiY3VzdG9tLWZlZWRiYWNrLWluY2x1ZGVkXCIsXG4gIFwiY3VzdG9tLWZlZWRiYWNrLWVhY2hcIixcbiAgXCJjdXN0b20tZmVlZGJhY2stbWF4XCIsXG4gIFwiYWktcGFja2FnZVwiLFxuICBcIm5pbWJseS1wYWNrYWdlXCIsXG4gIFwiY3VzdG9tLXBhY2thZ2VcIixcbiAgXCJub25lLXBhY2thZ2VcIixcbiAgXCJwbS1wZXJjZW50XCIsXG4gIFwicG0tbm9uZS1kZXNpZ24tcGVyY2VudFwiLFxuICBcImxhbmd1YWdlcy1pbmNsdWRlZFwiLFxuICBcImxhbmd1YWdlcy1zZWNvbmRcIixcbiAgXCJsYW5ndWFnZXMtZWFjaFwiLFxuICBcImxhbmd1YWdlcy1tYXhcIixcbiAgXCJsYW5ndWFnZXMtZ3Jvd3RoLWZyb21cIixcbiAgXCJsYW5ndWFnZXMtcHJvZmVzc2lvbmFsLWZyb21cIixcbiAgXCJwYWdlcy1zdGFydFwiLFxuICBcInBhZ2VzLW1heFwiLFxuICBcInBhZ2VzLXByb2Zlc3Npb25hbC1mcm9tXCJcbl07XG5mdW5jdGlvbiB3aXRoQ29kZXMoZW50cmllcywgaXRlbXMpIHtcbiAgY29uc3Qgb3V0ID0gZW50cmllcy5tYXAoKGVudHJ5KSA9PiAoeyAuLi5lbnRyeSwgb3B0aW9uczogWy4uLmVudHJ5Lm9wdGlvbnNdIH0pKTtcbiAgY29uc3QgYnlJZCA9IG5ldyBNYXAob3V0Lm1hcCgoZW50cnkpID0+IFtlbnRyeS5pZCwgZW50cnldKSk7XG4gIGxldCBoaWdoZXN0ID0gTWF0aC5tYXgoMCwgLi4ub3V0Lm1hcCgoZW50cnkpID0+IGVudHJ5LmNvZGUpKTtcbiAgZm9yIChjb25zdCB7IGlkLCBvcHRpb24gfSBvZiBpdGVtcykge1xuICAgIGxldCBlbnRyeSA9IGJ5SWQuZ2V0KGlkKTtcbiAgICBpZiAoIWVudHJ5KSB7XG4gICAgICBoaWdoZXN0ICs9IDE7XG4gICAgICBlbnRyeSA9IHsgaWQsIGNvZGU6IGhpZ2hlc3QsIG9wdGlvbnM6IFtdIH07XG4gICAgICBvdXQucHVzaChlbnRyeSk7XG4gICAgICBieUlkLnNldChpZCwgZW50cnkpO1xuICAgIH1cbiAgICBpZiAob3B0aW9uICYmICFlbnRyeS5vcHRpb25zLmluY2x1ZGVzKG9wdGlvbikpXG4gICAgICBlbnRyeS5vcHRpb25zLnB1c2gob3B0aW9uKTtcbiAgfVxuICByZXR1cm4gb3V0O1xufVxudmFyIGhvdXJzQ29sdW1ucyA9IFtcbiAgXCJpZFwiLFxuICBcIml0ZW1cIixcbiAgXCJvcHRpb25cIixcbiAgXCJoZWxwXCIsXG4gIFwiYWktZGVzaWduXCIsXG4gIFwiYWktYnVpbGRcIixcbiAgXCJuaW1ibHktZGVzaWduXCIsXG4gIFwibmltYmx5LWJ1aWxkXCIsXG4gIFwiY3VzdG9tLWRlc2lnblwiLFxuICBcImN1c3RvbS1idWlsZFwiLFxuICBcInBhY2thZ2VcIlxuXTtcbmZ1bmN0aW9uIHBhcnNlSG91cnModGV4dCkge1xuICByZXR1cm4gcmVhZFRhYmxlKHRleHQsIGhvdXJzQ29sdW1ucywgXCJob3Vycy5jc3ZcIik7XG59XG5mdW5jdGlvbiByb3dzRnJvbShyb3dzLCBjb25maWcpIHtcbiAgcmV0dXJuIHJvd3MubWFwKChyb3cpID0+IHtcbiAgICBjb25zdCBpdGVtID0gY29uZmlnLml0ZW1zW3Jvdy5pZF07XG4gICAgaWYgKCFpdGVtKVxuICAgICAgdGhyb3cgbmV3IEVycm9yKGBjb25maWcudHMgaGFzIG5vIGl0ZW0gJHtyb3cuaWR9OiBldmVyeSByb3cgb2YgaG91cnMuY3N2IG5lZWRzIG9uZWApO1xuICAgIGNvbnN0IG93biA9IHJvdy5vcHRpb24gPyBpdGVtLm9wdGlvbnM/Lltyb3cub3B0aW9uXSA6IHVuZGVmaW5lZDtcbiAgICBjb25zdCB2YWx1ZSA9IChmaWVsZCkgPT4gU3RyaW5nKG93bj8uW2ZpZWxkXSA/PyBpdGVtW2ZpZWxkXSA/PyBcIlwiKTtcbiAgICByZXR1cm4ge1xuICAgICAgaWQ6IHJvdy5pZCxcbiAgICAgIGl0ZW06IHJvdy5pdGVtLFxuICAgICAgb3B0aW9uOiByb3cub3B0aW9uLFxuICAgICAgcGxhY2U6IGl0ZW0ucGxhY2UsXG4gICAgICB0eXBlOiBpdGVtLnR5cGUgPz8gXCJcIixcbiAgICAgIHN0YXR1czogdmFsdWUoXCJzdGF0dXNcIiksXG4gICAgICB1bml0OiB2YWx1ZShcInVuaXRcIiksXG4gICAgICBzdGFydDogdmFsdWUoXCJzdGFydFwiKSxcbiAgICAgIG1heDogdmFsdWUoXCJtYXhcIiksXG4gICAgICBcImJ1aWxkLWFpXCI6IHJvd1tcImFpLWJ1aWxkXCJdLFxuICAgICAgXCJidWlsZC1uaW1ibHlcIjogcm93W1wibmltYmx5LWJ1aWxkXCJdLFxuICAgICAgXCJidWlsZC1jdXN0b21cIjogcm93W1wiY3VzdG9tLWJ1aWxkXCJdLFxuICAgICAgXCJkZXNpZ24tYWlcIjogcm93W1wiYWktZGVzaWduXCJdLFxuICAgICAgXCJkZXNpZ24tbmltYmx5XCI6IHJvd1tcIm5pbWJseS1kZXNpZ25cIl0sXG4gICAgICBcImRlc2lnbi1jdXN0b21cIjogcm93W1wiY3VzdG9tLWRlc2lnblwiXSxcbiAgICAgIHBhY2thZ2U6IHJvdy5wYWNrYWdlLFxuICAgICAgdGllcjogdmFsdWUoXCJ0aWVyXCIpLFxuICAgICAgbm90ZTogcm93LmhlbHBcbiAgICB9O1xuICB9KTtcbn1cbmZ1bmN0aW9uIHJ1bGVzRnJvbShjb25maWcpIHtcbiAgY29uc3QgcnVsZXMgPSB7fTtcbiAgZm9yIChjb25zdCBuYW1lIG9mIHJ1bGVOYW1lcykge1xuICAgIGNvbnN0IHZhbHVlID0gY29uZmlnLnJ1bGVzW25hbWVdO1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKVxuICAgICAgdGhyb3cgbmV3IEVycm9yKGBjb25maWcudHMgaGFzIG5vIHJ1bGUgJHtuYW1lfWApO1xuICAgIHJ1bGVzW25hbWVdID0gU3RyaW5nKHZhbHVlKTtcbiAgfVxuICByZXR1cm4gcnVsZXM7XG59XG5cbi8vIHNyYy9jYXRhbG9nLnRzXG52YXIgcGFja2FnZU5hbWUgPSB7XG4gIGVzc2VudGlhbDogXCJFc3NlbnRpYWxcIixcbiAgZ3Jvd3RoOiBcIkdyb3d0aFwiLFxuICBwbGF0Zm9ybTogXCJQbGF0Zm9ybVwiXG59O1xudmFyIGVkaXRpb25MYWJlbCA9IHtcbiAgZnJlZTogXCJGcmVlIHRvb2xzXCIsXG4gIHN0YXJ0ZXI6IFwiU3RhcnRlclwiLFxuICBwcm9mZXNzaW9uYWw6IFwiUHJvZmVzc2lvbmFsXCIsXG4gIGVudGVycHJpc2U6IFwiRW50ZXJwcmlzZVwiXG59O1xudmFyIGVkaXRpb25SYW5rID0ge1xuICBmcmVlOiAwLFxuICBzdGFydGVyOiAxLFxuICBwcm9mZXNzaW9uYWw6IDIsXG4gIGVudGVycHJpc2U6IDNcbn07XG52YXIgYWx3YXlzT25UaWxlSWRzID0gW1xuICBcInRlbXBsYXRlc1wiLFxuICBcInNlY3Rpb25zXCIsXG4gIFwibWVudVwiLFxuICBcImxhbmd1YWdlc1wiLFxuICBcImhlYWRlclwiLFxuICBcImZvb3RlclwiLFxuICBcInNldHVwXCIsXG4gIFwia2lja29mZlwiLFxuICBcInRyYWluaW5nXCJcbl07XG5mdW5jdGlvbiBpc0Fsd2F5c09uKGlkKSB7XG4gIHJldHVybiBhbHdheXNPblRpbGVJZHMuc29tZSgoaXRlbSkgPT4gaXRlbSA9PT0gaWQpO1xufVxudmFyIGluY2x1c2lvblBvcG92ZXJzID0ge1xuICBVbmljYXJkOiB7XG4gICAgdGV4dDogXCJUaGUgbW9zdCBmbGV4aWJsZSBhbmQgZWRpdG9yLWZyaWVuZGx5IG1vZHVsZSBpbiB0aGUgSHViU3BvdCBDTVMgZWNvc3lzdGVtLiBcIiArIFwiT25lIG1vZHVsZSBnaXZlcyBlZGl0b3JzIHVwIHRvIDMwIGNvbnRlbnQgdmFyaWFudHMuXCIsXG4gICAgZGVtbzogXCJodHRwczovL3d3dy5uaW1ibHkudGVjaC91bmljYXJkLXZhcmlhdGlvbnMxXCJcbiAgfSxcbiAgXCJVbmljYXJkIER1b1wiOiB7XG4gICAgdGV4dDogXCJVbmljYXJkIGFzIGEgcGFpciwgc2lkZSBieSBzaWRlLiBUaGUgbW9zdCBmbGV4aWJsZSBhbmQgZWRpdG9yLWZyaWVuZGx5IG1vZHVsZSBpbiB0aGUgXCIgKyBcIkh1YlNwb3QgQ01TIGVjb3N5c3RlbSwgd2l0aCB1cCB0byAzMCBjb250ZW50IHZhcmlhbnRzIGZyb20gYSBzaW5nbGUgbW9kdWxlLlwiLFxuICAgIGRlbW86IHRydWVcbiAgfSxcbiAgXCJDb250ZW50IG1vZHVsZXNcIjoge1xuICAgIGl0ZW1zOiBbXG4gICAgICBcIkF1ZGlvIFBsYXllclwiLFxuICAgICAgXCJCdXR0b25cIixcbiAgICAgIFwiQ2FsbC10by1BY3Rpb24gKENUQSlcIixcbiAgICAgIFwiRm9ybVwiLFxuICAgICAgXCJIZWFkaW5nXCIsXG4gICAgICBcIkltYWdlXCIsXG4gICAgICBcIk1haW4gQ1RBXCIsXG4gICAgICBcIk1lZXRpbmdzXCIsXG4gICAgICBcIk9uZSBMaW5lIG9mIFRleHRcIixcbiAgICAgIFwiUGF5bWVudFwiLFxuICAgICAgXCJSaWNoIFRleHRcIixcbiAgICAgIFwiUlNTIExpc3RpbmdcIixcbiAgICAgIFwiU2ltcGxlIE1lbnVcIixcbiAgICAgIFwiVmlkZW9cIixcbiAgICAgIFwiV2hhdHNBcHAgTGlua1wiXG4gICAgXVxuICB9LFxuICBcIlN5c3RlbSBwYWdlc1wiOiB7XG4gICAgdGV4dDogXCI0MDQgYW5kIDUwMCBlcnJvciBwYWdlcywgc3Vic2NyaXB0aW9uIHBhZ2UsIGJhY2t1cCB1bnN1YnNjcmliZSBwYWdlLCBhbmQgc3Vic2NyaXB0aW9ucyB1cGRhdGUgcGFnZS5cIlxuICB9LFxuICBcIkh1YlNwb3QgQ1RBc1wiOiB7XG4gICAgdGV4dDogXCJIdWJTcG90IGNhbGxzLXRvLWFjdGlvbiBmb3IgdGhlIHNpdGUsIGFuZCBmb3IgZW1haWxzLlwiLFxuICAgIGl0ZW1zOiBbXG4gICAgICBcIkJhbm5lcjogZml4ZWQgdG8gdGhlIHRvcCBvciBib3R0b20sIGFuZCBpdCBzdGF5cyB3aGlsZSB0aGUgdmlzaXRvciBzY3JvbGxzLlwiLFxuICAgICAgXCJQb3AtdXAgYm94OiBhcHBlYXJzIG9uIGEgc2NoZWR1bGUgeW91IHNldC5cIixcbiAgICAgIFwiU2xpZGUtaW46IHNsaWRlcyBpbiBmcm9tIGEgY29ybmVyIGFuZCBzdGF5cyB3aGlsZSB0aGUgdmlzaXRvciBzY3JvbGxzLlwiLFxuICAgICAgXCJFbWJlZGRlZDogYSBidXR0b24sIGJhbm5lciwgb3IgY2FsbC10by1hY3Rpb24gb24gYSBwYWdlIG9yIGluIGEgSHViU3BvdCBlbWFpbC5cIixcbiAgICAgIFwiRW1iZWRkZWQgaW1hZ2U6IGFuIGltYWdlIG9uIGEgcGFnZSBvciBpbiBhbiBlbWFpbC5cIlxuICAgIF1cbiAgfVxufTtcbnZhciBzdGFydGluZ1BvaW50cyA9IFtcbiAge1xuICAgIGlkOiBcImNtcy1yZWFjdFwiLFxuICAgIGxhYmVsOiBcIkNNUyBSZWFjdCBwcm9qZWN0XCIsXG4gICAgaG91cnM6IDAsXG4gICAgZGV0YWlsOiBcIkEgSHViU3BvdCBQcm9qZWN0cyB0aGVtZS4gSG91cnMgY29tZSBvbmx5IGZyb20gdGhlIGl0ZW1zIGJlbG93LlwiXG4gIH1cbl07XG52YXIgcHJvamVjdE5hbWUgPSBcIlByb2plY3RcIjtcbnZhciBncm91cHMgPSBbXG4gIHsgaWQ6IFwiZGVzaWduXCIsIGxhYmVsOiBcIkRlc2lnblwiLCBsYXlvdXQ6IFwicGFpclwiIH0sXG4gIHsgaWQ6IFwic2l0ZVwiLCBsYWJlbDogXCJcIiwgbGF5b3V0OiBcInRpbGVzXCIgfSxcbiAgeyBpZDogXCJsYW5ndWFnZXNcIiwgbGFiZWw6IFwiTGFuZ3VhZ2VzXCIsIGxheW91dDogXCJ3aWRlXCIgfSxcbiAgeyBpZDogXCJmZWF0dXJlc1wiLCBsYWJlbDogXCJFeHRyYSBmZWF0dXJlc1wiLCBsYXlvdXQ6IFwidGlsZXNcIiB9LFxuICB7IGlkOiBcImJsb2dcIiwgbGFiZWw6IFwiQmxvZ1wiLCBsYXlvdXQ6IFwidGlsZXNcIiB9LFxuICB7IGlkOiBcImNhdGFsb2d1ZVwiLCBsYWJlbDogXCJcIiwgbGF5b3V0OiBcInRpbGVzXCIgfSxcbiAgeyBpZDogXCJtZW1iZXJzaGlwXCIsIGxhYmVsOiBcIk1lbWJlcnNoaXBzXCIsIGxheW91dDogXCJ0aWxlc1wiIH0sXG4gIHsgaWQ6IFwiY29udGVudFwiLCBsYWJlbDogXCJDb250ZW50XCIsIGxheW91dDogXCJ0aWxlc1wiIH1cbl07XG52YXIgYmFzaWNzVGlsZUlkcyA9IFtcbiAgXCJ0ZW1wbGF0ZXNcIixcbiAgXCJzZWN0aW9uc1wiLFxuICBcIm1lbnVcIixcbiAgXCJoZWFkZXJcIixcbiAgXCJmb290ZXJcIixcbiAgXCJzZXR1cFwiLFxuICBcImtpY2tvZmZcIixcbiAgXCJ0cmFpbmluZ1wiXG5dO1xudmFyIG1hZGVMaW5lSWRzID0geyB2YXJpYW50czogXCJhaS12YXJpYW50c1wiLCBtYW5hZ2VtZW50OiBcInByb2plY3QtbWFuYWdlbWVudFwiIH07XG52YXIgcHJvamVjdEJhc2ljSWRzID0gW1wia2lja29mZlwiLCBcInRyYWluaW5nXCJdO1xudmFyIG9uY2VCYXNpY0lkcyA9IFtcImhlYWRlclwiLCBcImZvb3RlclwiLCBcInNldHVwXCIsIFwia2lja29mZlwiXTtcbnZhciBodWJOYW1lID0ge1xuICBtYXJrZXRpbmc6IFwiTWFya2V0aW5nIEh1YlwiLFxuICBzZXJ2aWNlOiBcIlNlcnZpY2UgSHViXCIsXG4gIG9wZXJhdGlvbnM6IFwiT3BlcmF0aW9ucyBIdWJcIixcbiAgc2FsZXM6IFwiU2FsZXMgSHViXCIsXG4gIGNvbW1lcmNlOiBcIkNvbW1lcmNlIEh1YlwiLFxuICBjcm06IFwiU21hcnQgQ1JNXCJcbn07XG52YXIgcGFyY2VscyA9IFtcbiAge1xuICAgIGlkOiBcImVzc2VudGlhbFwiLFxuICAgIGxhYmVsOiBwYWNrYWdlTmFtZS5lc3NlbnRpYWwsXG4gICAgY3VzdG9tZXI6IFwiQSBzbWFsbGVyIHdlYnNpdGU6IHVwIHRvIDQgcGFnZSB0ZW1wbGF0ZXMsIDEwIHNlY3Rpb25zLCBvbmUgbGFuZ3VhZ2UgYW5kIHNpbXBsZSBtZW51XCIsXG4gICAgdXN1YWxFZGl0aW9uOiBcInN0YXJ0ZXJcIixcbiAgICBtYXhFeHRyYXM6IDAsXG4gICAgaXRlbXM6IFtdXG4gIH0sXG4gIHtcbiAgICBpZDogXCJncm93dGhcIixcbiAgICBsYWJlbDogcGFja2FnZU5hbWUuZ3Jvd3RoLFxuICAgIGN1c3RvbWVyOiBcIkEgbGFyZ2VyIHdlYnNpdGU6IDUgb3IgbW9yZSBwYWdlIHRlbXBsYXRlcywgbW9yZSBzZWN0aW9ucyBvciBsYW5ndWFnZXMsIG9yIGFuIGFkdmFuY2VkIG1lbnUsIHNlYXJjaCwgb3IgYmxvZy5cIixcbiAgICB1c3VhbEVkaXRpb246IFwicHJvZmVzc2lvbmFsXCIsXG4gICAgbWF4RXh0cmFzOiAwLFxuICAgIGl0ZW1zOiBbXVxuICB9LFxuICB7XG4gICAgaWQ6IFwicGxhdGZvcm1cIixcbiAgICBsYWJlbDogcGFja2FnZU5hbWUucGxhdGZvcm0sXG4gICAgY3VzdG9tZXI6IFwiVGhlIHdlYnNpdGUgcGx1cyBhIHByb2R1Y3QgY2F0YWxvZ3VlLCBhbmQgb3RoZXIgZXh0cmEgZmVhdHVyZXMuXCIsXG4gICAgdXN1YWxFZGl0aW9uOiBcInByb2Zlc3Npb25hbFwiLFxuICAgIG1heEV4dHJhczogMCxcbiAgICBpdGVtczogW11cbiAgfVxuXTtcbnZhciBzaGFwZUNob2ljZXMgPSBwYXJjZWxzLm1hcCgocGFyY2VsKSA9PiAoe1xuICBpZDogcGFyY2VsLmlkLFxuICBsYWJlbDogcGFyY2VsLmxhYmVsLFxuICBjdXN0b21lcjogcGFyY2VsLmN1c3RvbWVyLFxuICB1c3VhbEVkaXRpb246IHBhcmNlbC51c3VhbEVkaXRpb25cbn0pKTtcbmZ1bmN0aW9uIGdldFN0YXJ0aW5nUG9pbnQoaWQpIHtcbiAgY29uc3QgZm91bmQgPSBzdGFydGluZ1BvaW50cy5maW5kKChpdGVtKSA9PiBpdGVtLmlkID09PSBpZCk7XG4gIGlmICghZm91bmQpXG4gICAgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIHN0YXJ0aW5nIHBvaW50OiAke2lkfWApO1xuICByZXR1cm4gZm91bmQ7XG59XG5mdW5jdGlvbiBnZXRQYXJjZWwoaWQpIHtcbiAgY29uc3QgZm91bmQgPSBwYXJjZWxzLmZpbmQoKGl0ZW0pID0+IGl0ZW0uaWQgPT09IGlkKTtcbiAgaWYgKCFmb3VuZClcbiAgICB0aHJvdyBuZXcgRXJyb3IoYFVua25vd24gcGFyY2VsOiAke2lkfWApO1xuICByZXR1cm4gZm91bmQ7XG59XG52YXIgcnVsZVBhY2thZ2VzID0gW1wiZ3Jvd3RoXCIsIFwicGxhdGZvcm1cIl07XG52YXIgcnVsZUVkaXRpb25zID0gW1wicHJvZmVzc2lvbmFsXCIsIFwiZW50ZXJwcmlzZVwiXTtcbnZhciBwbGFjZXMgPSBbXCJiYXNpY3NcIiwgXCJzaGVsZlwiLCBcImJsb2dcIiwgXCJjYXRhbG9ndWVcIiwgXCJtZW1iZXJzaGlwXCJdO1xudmFyIHBsYWNlTmFtZSA9IHtcbiAgYmxvZzogXCJCbG9nXCIsXG4gIGNhdGFsb2d1ZTogXCJQcm9kdWN0IGNhdGFsb2d1ZVwiLFxuICBtZW1iZXJzaGlwOiBcIk1lbWJlcnNoaXBzXCJcbn07XG52YXIgY2F0YWxvZ3VlSWQgPSBcInByb2R1Y3QtY2F0YWxvZ3VlXCI7XG52YXIgZGVzaWduQ2hvaWNlcyA9IFtcbiAge1xuICAgIGtpbmQ6IFwiYWlcIixcbiAgICBpZDogXCJhaS1kZXNpZ25cIixcbiAgICBmZWVkYmFja0lkOiBcImFpLWZlZWRiYWNrXCIsXG4gICAgZmVlZGJhY2tOYW1lOiBcIkFJIGZlZWRiYWNrXCIsXG4gICAgbGFiZWw6IFwiQUkgZ2VuZXJhdGVkXCIsXG4gICAgbmFtZTogXCJBSSBnZW5lcmF0ZWQgZGVzaWduXCIsXG4gICAgbm90ZTogXCJBSSBnZW5lcmF0ZXMgd2hvbGUgZGVzaWducyBmcm9tIHRoZSBjbGllbnQncyBicmllZi4gVGhlIGNsaWVudCBwaWNrcyBvbmUuXCJcbiAgfSxcbiAge1xuICAgIGtpbmQ6IFwibmltYmx5XCIsXG4gICAgaWQ6IFwibmltYmx5LWRlc2lnblwiLFxuICAgIGZlZWRiYWNrSWQ6IFwibmltYmx5LWZlZWRiYWNrXCIsXG4gICAgZmVlZGJhY2tOYW1lOiBcIk5pbWJseSBmZWVkYmFja1wiLFxuICAgIGxhYmVsOiBcIk5pbWJseVwiLFxuICAgIG5hbWU6IFwiTmltYmx5IGRlc2lnblwiLFxuICAgIG5vdGU6IFwiQSBkZXNpZ25lciBhZGFwdHMgTmltYmx5J3MgZGVmYXVsdCB0ZW1wbGF0ZXMgdG8gdGhlIGNsaWVudCdzIGJyaWVmLlwiXG4gIH0sXG4gIHtcbiAgICBraW5kOiBcImN1c3RvbVwiLFxuICAgIGlkOiBcImN1c3RvbS1kZXNpZ25cIixcbiAgICBmZWVkYmFja0lkOiBcImN1c3RvbS1mZWVkYmFja1wiLFxuICAgIGZlZWRiYWNrTmFtZTogXCJDdXN0b20gZmVlZGJhY2tcIixcbiAgICBsYWJlbDogXCJDdXN0b21cIixcbiAgICBuYW1lOiBcIkN1c3RvbSBkZXNpZ25cIixcbiAgICBub3RlOiBcIkEgZGVzaWduZXIgY3JlYXRlcyBhIGZ1bGx5IGN1c3RvbSBkZXNpZ24gZnJvbSB0aGUgY2xpZW50J3MgYnJpZWYuXCJcbiAgfSxcbiAge1xuICAgIGtpbmQ6IFwibm9uZVwiLFxuICAgIGlkOiBcIm5vLWRlc2lnblwiLFxuICAgIGxhYmVsOiBcIk5vbmVcIixcbiAgICBuYW1lOiBcIk5vIGRlc2lnblwiLFxuICAgIG5vdGU6IFwiVGhlIGNsaWVudCBwcm92aWRlcyB0aGUgZGVzaWduLiBObyBkZXNpZ24gaG91cnM7IGJ1aWxkIGhvdXJzIGFzIGZvciBDdXN0b20uXCJcbiAgfVxuXTtcbnZhciBzdGFydGluZ0Rlc2lnbiA9IGRlc2lnbkNob2ljZXMuZmluZCgoY2hvaWNlKSA9PiBjaG9pY2Uua2luZCA9PT0gXCJuaW1ibHlcIik7XG52YXIgcnVsZVRpbGVJZHMgPSBbXG4gIC4uLmRlc2lnbkNob2ljZXMuZmxhdE1hcCgoY2hvaWNlKSA9PiBbXG4gICAgY2hvaWNlLmlkLFxuICAgIC4uLmNob2ljZS5mZWVkYmFja0lkID8gW2Nob2ljZS5mZWVkYmFja0lkXSA6IFtdXG4gIF0pLFxuICBcImxhbmd1YWdlc1wiXG5dO1xudmFyIG5lZWRlZElkcyA9IGJhc2ljc1RpbGVJZHM7XG52YXIgcGFydHNPZiA9IHtcbiAgXCJibG9nLXNldHVwc1wiOiBbXCJibG9nLWxpc3RcIiwgXCJibG9nLXBvc3RcIiwgXCJibG9nLXJlY2VudFwiXSxcbiAgXCJwcm9kdWN0LWNhdGFsb2d1ZVwiOiBbXCJjYXRhbG9ndWUtY3VzdG9tXCIsIFwiZmF2b3JpdGUtcHJvZHVjdHNcIiwgXCJyZWxhdGVkLXByb2R1Y3RzXCJdLFxuICBtZW1iZXJzaGlwOiBbXCJtZW1iZXJzaGlwLWdyb3Vwc1wiLCBcIm1lbWJlcnNoaXAtc29jaWFsXCIsIFwibWVtYmVyc2hpcC1hcmVhXCJdXG59O1xudmFyIGNhcmRQbGFjZXMgPSB7XG4gIFwiYmxvZy1zZXR1cHNcIjogXCJibG9nXCIsXG4gIFwicHJvZHVjdC1jYXRhbG9ndWVcIjogXCJjYXRhbG9ndWVcIixcbiAgbWVtYmVyc2hpcDogXCJtZW1iZXJzaGlwXCJcbn07XG52YXIgb3B0aW9uYWxQYXJ0SWRzID0gW1xuICBcImJsb2ctcmVjZW50XCIsXG4gIFwiZmF2b3JpdGUtcHJvZHVjdHNcIixcbiAgXCJyZWxhdGVkLXByb2R1Y3RzXCIsXG4gIFwibWVtYmVyc2hpcC1zb2NpYWxcIixcbiAgXCJtZW1iZXJzaGlwLWFyZWFcIlxuXTtcbmZ1bmN0aW9uIHJlcXVpcmVkUGFydHNPZihpZCkge1xuICByZXR1cm4gKHBhcnRzT2ZbaWRdID8/IFtdKS5maWx0ZXIoKHBhcnQpID0+ICFvcHRpb25hbFBhcnRJZHMuaW5jbHVkZXMocGFydCkgJiYgcGFydCAhPT0gXCJjYXRhbG9ndWUtY3VzdG9tXCIpO1xufVxuZnVuY3Rpb24gb3duZXJPZihpZCkge1xuICByZXR1cm4gT2JqZWN0LmVudHJpZXMocGFydHNPZikuZmluZCgoWywgcGFydHNdKSA9PiBwYXJ0cy5pbmNsdWRlcyhpZCkpPy5bMF07XG59XG5mdW5jdGlvbiBoYXNTdGF0dXMoaWQpIHtcbiAgcmV0dXJuICFpc0Fsd2F5c09uKGlkKSAmJiAhcnVsZVRpbGVJZHMuaW5jbHVkZXMoaWQpICYmICghaXNQYXJ0KGlkKSB8fCBvcHRpb25hbFBhcnRJZHMuaW5jbHVkZXMoaWQpKTtcbn1cbmZ1bmN0aW9uIGlzUGFydChpZCkge1xuICByZXR1cm4gT2JqZWN0LnZhbHVlcyhwYXJ0c09mKS5zb21lKChwYXJ0cykgPT4gcGFydHMuaW5jbHVkZXMoaWQpKTtcbn1cbmZ1bmN0aW9uIGlzU291cmNlKGlkLCBwbGFjZSkge1xuICByZXR1cm4gcGxhY2UgPT09IFwiY2F0YWxvZ3VlXCIgJiYgIWlzUGFydChpZCk7XG59XG52YXIgbW9kdWxlQmFzZWRPcHRpb24gPSBcIk1vZHVsZSBiYXNlZFwiO1xudmFyIHNzb09wdGlvbiA9IFwiU1NPXCI7XG5mdW5jdGlvbiBibG9ja2luZ09wdGlvbihpZCwgcGxhY2UpIHtcbiAgaWYgKGlzU291cmNlKGlkLCBwbGFjZSkpXG4gICAgcmV0dXJuIHsgb3B0aW9uOiBtb2R1bGVCYXNlZE9wdGlvbiwgcGFydDogXCJyZWxhdGVkLXByb2R1Y3RzXCIgfTtcbiAgaWYgKGlkID09PSBcIm1lbWJlcnNoaXBcIilcbiAgICByZXR1cm4geyBvcHRpb246IHNzb09wdGlvbiwgcGFydDogXCJtZW1iZXJzaGlwLXNvY2lhbFwiIH07XG4gIHJldHVybjtcbn1cbmZ1bmN0aW9uIGZhaWwocm93LCBtZXNzYWdlKSB7XG4gIHRocm93IG5ldyBFcnJvcihgJHtyb3cuaXRlbSB8fCByb3cuaWR9JHtyb3cub3B0aW9uID8gYCwgJHtyb3cub3B0aW9ufWAgOiBcIlwifTogJHttZXNzYWdlfWApO1xufVxuZnVuY3Rpb24gbnVtYmVyKHJvdywgY29sdW1uLCBmYWxsYmFjaykge1xuICBjb25zdCB0ZXh0ID0gcm93W2NvbHVtbl07XG4gIGlmICh0ZXh0ID09PSBcIlwiKVxuICAgIHJldHVybiBmYWxsYmFjaztcbiAgY29uc3QgdmFsdWUgPSBOdW1iZXIodGV4dCk7XG4gIGlmICghTnVtYmVyLmlzSW50ZWdlcih2YWx1ZSkgfHwgdmFsdWUgPCAwKSB7XG4gICAgZmFpbChyb3csIGAke2NvbHVtbn0gbXVzdCBiZSBhIHdob2xlIG51bWJlciwgMCBvciBtb3JlLiBJdCBpcyBcIiR7dGV4dH1cImApO1xuICB9XG4gIHJldHVybiB2YWx1ZTtcbn1cbmZ1bmN0aW9uIGJsYW5rKHJvdywgY29sdW1ucywgd2h5KSB7XG4gIGZvciAoY29uc3QgY29sdW1uIG9mIGNvbHVtbnMpIHtcbiAgICBpZiAocm93W2NvbHVtbl0gIT09IFwiXCIpXG4gICAgICBmYWlsKHJvdywgYCR7Y29sdW1ufSBtdXN0IGJlIGVtcHR5OiAke3doeX1gKTtcbiAgfVxufVxuZnVuY3Rpb24gbmVlZHMocm93LCBjb2x1bW4sIG5hbWVzKSB7XG4gIGNvbnN0IHRleHQgPSByb3dbY29sdW1uXTtcbiAgaWYgKHRleHQgPT09IFwiXCIpXG4gICAgcmV0dXJuIG51bGw7XG4gIGNvbnN0IG1hdGNoID0gL14oXFx3KykoPzpcXHMrZnJvbVxccysoXFxkKykpPyQvLmV4ZWModGV4dCk7XG4gIGNvbnN0IGtub3duID0gbmFtZXMuZmluZCgoaXRlbSkgPT4gaXRlbSA9PT0gbWF0Y2g/LlsxXSk7XG4gIGlmICghbWF0Y2ggfHwgIWtub3duKSB7XG4gICAgZmFpbChyb3csIGAke2NvbHVtbn0gbXVzdCBiZSAke25hbWVzLmpvaW4oXCIgb3IgXCIpfSwgYW5kIHRvIHN0YXJ0IGF0IGEgcXVhbnRpdHksIFwiZnJvbVwiIGFuZCB0aGF0IG51bWJlciwgYXMgaW4gJHtuYW1lc1swXX0gZnJvbSA1LiBJdCBpcyBcIiR7dGV4dH1cImApO1xuICB9XG4gIHJldHVybiB7IG5hbWU6IGtub3duLCBhdDogbWF0Y2hbMl0gPT09IHVuZGVmaW5lZCA/IG51bGwgOiBOdW1iZXIobWF0Y2hbMl0pIH07XG59XG5mdW5jdGlvbiBpblNlbnRlbmNlKGxhYmVsKSB7XG4gIGNvbnN0IHdvcmQgPSBsYWJlbC5zcGxpdChcIiBcIilbMF0gPz8gXCJcIjtcbiAgcmV0dXJuIC9bQS1aXS8udGVzdCh3b3JkLnNsaWNlKDEpKSA/IGxhYmVsIDogbGFiZWwuY2hhckF0KDApLnRvTG93ZXJDYXNlKCkgKyBsYWJlbC5zbGljZSgxKTtcbn1cbnZhciB3aXRoUXR5ID0gKHRleHQsIHF0eSkgPT4gdGV4dC5yZXBsYWNlQWxsKFwie3F0eX1cIiwgU3RyaW5nKHF0eSkpO1xuZnVuY3Rpb24gcGFja2FnZVJlYXNvbihzdGVwLCBsYWJlbCwgbW9kZSkge1xuICBjb25zdCB0ZXh0ID0gbW9kZSA/IGAke21vZGV9ICR7aW5TZW50ZW5jZShsYWJlbCl9YCA6IHN0ZXAuYXQgPT09IG51bGwgPyBsYWJlbCA6IGB7cXR5fSAke2luU2VudGVuY2UobGFiZWwpfWA7XG4gIHJldHVybiAocXR5KSA9PiB3aXRoUXR5KHRleHQsIHF0eSk7XG59XG5mdW5jdGlvbiBlZGl0aW9uUmVhc29uKHN0ZXAsIGxhYmVsLCBtb2RlKSB7XG4gIGNvbnN0IHRpZXIgPSBgQ29udGVudCBIdWIgJHtlZGl0aW9uTGFiZWxbc3RlcC5uYW1lXX1gO1xuICBpZiAobW9kZSlcbiAgICByZXR1cm4gYCR7bW9kZX0gJHtpblNlbnRlbmNlKGxhYmVsKX0gbmVlZHMgJHt0aWVyfWA7XG4gIHJldHVybiBzdGVwLmF0ID09PSBudWxsID8gYCR7bGFiZWx9IG5lZWRzICR7dGllcn1gIDogYHtxdHl9ICR7aW5TZW50ZW5jZShsYWJlbCl9IG5lZWQgJHt0aWVyfWA7XG59XG5mdW5jdGlvbiBjaGVja05vdGUocm93KSB7XG4gIGZvciAoY29uc3QgWywgbmFtZV0gb2Ygcm93Lm5vdGUubWF0Y2hBbGwoL1xceyhcXHcqKVxcfS9nKSkge1xuICAgIGlmIChuYW1lICE9PSBcImJ1aWxkXCIpXG4gICAgICBmYWlsKHJvdywgYG5vdGUgY2FuIGhvbGQge2J1aWxkfSwgdGhlIGJ1aWxkIGhvdXJzLCBhbmQgbm90aGluZyBlbHNlIGluIHsgfWApO1xuICB9XG4gIHJldHVybiByb3cubm90ZTtcbn1cbmZ1bmN0aW9uIGZpbGxOb3RlKHRleHQsIGJ1aWxkLCBjaG9pY2UpIHtcbiAgcmV0dXJuIHRleHQucmVwbGFjZUFsbChcIntidWlsZH1cIiwgU3RyaW5nKGJ1aWxkW2J1aWxkS2luZChjaG9pY2UpXSkpO1xufVxuZnVuY3Rpb24gdGlsZU5vdGUodGlsZSwgY2hvaWNlKSB7XG4gIHJldHVybiBmaWxsTm90ZSh0aWxlLnN1bW1hcnksIHRpbGUuYnVpbGQsIGNob2ljZSk7XG59XG5mdW5jdGlvbiBvcHRpb25Ob3Rlcyh0aWxlLCBjaG9pY2UpIHtcbiAgcmV0dXJuIHRpbGUubW9kZXM/Lm1hcCgobW9kZSkgPT4gbW9kZS5kZXRhaWwgPyBmaWxsTm90ZShtb2RlLmRldGFpbCwgbW9kZS5idWlsZCwgY2hvaWNlKSA6IHRpbGVOb3RlKHRpbGUsIGNob2ljZSkpID8/IFt0aWxlTm90ZSh0aWxlLCBjaG9pY2UpXTtcbn1cbnZhciBub0J1aWxkID0geyBhaTogMCwgbmltYmx5OiAwLCBjdXN0b206IDAgfTtcbnZhciBub0Rlc2lnbiA9IHsgYWk6IDAsIG5pbWJseTogMCwgY3VzdG9tOiAwIH07XG52YXIgc2FtZSA9IChob3VycykgPT4gKHsgYWk6IGhvdXJzLCBuaW1ibHk6IGhvdXJzLCBjdXN0b206IGhvdXJzIH0pO1xuZnVuY3Rpb24gYnVpbGRSYXRlKHJvdykge1xuICByZXR1cm4ge1xuICAgIGFpOiBudW1iZXIocm93LCBcImJ1aWxkLWFpXCIsIDApLFxuICAgIG5pbWJseTogbnVtYmVyKHJvdywgXCJidWlsZC1uaW1ibHlcIiwgMCksXG4gICAgY3VzdG9tOiBudW1iZXIocm93LCBcImJ1aWxkLWN1c3RvbVwiLCAwKVxuICB9O1xufVxuZnVuY3Rpb24gZGVzaWduUmF0ZShyb3cpIHtcbiAgcmV0dXJuIHtcbiAgICBhaTogbnVtYmVyKHJvdywgXCJkZXNpZ24tYWlcIiwgMCksXG4gICAgbmltYmx5OiBudW1iZXIocm93LCBcImRlc2lnbi1uaW1ibHlcIiwgMCksXG4gICAgY3VzdG9tOiBudW1iZXIocm93LCBcImRlc2lnbi1jdXN0b21cIiwgMClcbiAgfTtcbn1cbnZhciBob3VyQ29sdW1ucyA9IFtcbiAgXCJidWlsZC1haVwiLFxuICBcImJ1aWxkLW5pbWJseVwiLFxuICBcImJ1aWxkLWN1c3RvbVwiLFxuICBcImRlc2lnbi1haVwiLFxuICBcImRlc2lnbi1uaW1ibHlcIixcbiAgXCJkZXNpZ24tY3VzdG9tXCJcbl07XG5mdW5jdGlvbiBwbGFjZU9mKHJvdykge1xuICBjb25zdCBwbGFjZSA9IHBsYWNlcy5maW5kKChpdGVtKSA9PiBpdGVtID09PSByb3cucGxhY2UpO1xuICBpZiAoIXBsYWNlKVxuICAgIGZhaWwocm93LCBgcGxhY2UgbXVzdCBiZSBvbmUgb2YgJHtwbGFjZXMuam9pbihcIiwgXCIpfS4gSXQgaXMgXCIke3Jvdy5wbGFjZX1cImApO1xuICBjb25zdCBiYXNpYyA9IGJhc2ljc1RpbGVJZHMuc29tZSgoaWQpID0+IGlkID09PSByb3cuaWQpO1xuICBjb25zdCBvd25lciA9IGNhcmRQbGFjZXNbcm93LmlkXSA/IHJvdy5pZCA6IG93bmVyT2Yocm93LmlkKTtcbiAgY29uc3QgZXhwZWN0ZWQgPSBiYXNpYyA/IFwiYmFzaWNzXCIgOiBvd25lciA/IGNhcmRQbGFjZXNbb3duZXJdID8/IG51bGwgOiBudWxsO1xuICBpZiAoZXhwZWN0ZWQgJiYgcGxhY2UgIT09IGV4cGVjdGVkKVxuICAgIGZhaWwocm93LCBgcGxhY2UgbXVzdCBiZSAke2V4cGVjdGVkfS4gSXQgaXMgJHtwbGFjZX1gKTtcbiAgaWYgKCFleHBlY3RlZCAmJiBwbGFjZSAhPT0gXCJzaGVsZlwiICYmIHBsYWNlICE9PSBcImNhdGFsb2d1ZVwiKSB7XG4gICAgY29uc3QgZml4ZWQgPSBwbGFjZSA9PT0gXCJiYXNpY3NcIiA/IFsuLi5iYXNpY3NUaWxlSWRzXSA6IE9iamVjdC5rZXlzKGNhcmRQbGFjZXMpLmZpbHRlcigoaWQpID0+IGNhcmRQbGFjZXNbaWRdID09PSBwbGFjZSkuZmxhdE1hcCgoaWQpID0+IFtpZCwgLi4ucGFydHNPZltpZF0gPz8gW11dKTtcbiAgICBmYWlsKHJvdywgYHBsYWNlIGNhbm5vdCBiZSAke3BsYWNlfTogaXQgaG9sZHMgJHtmaXhlZC5qb2luKFwiLCBcIil9YCk7XG4gIH1cbiAgaWYgKHJvdy50eXBlICE9PSBcIlwiICYmIHJvdy50eXBlICE9PSBcImNvbnRlbnRcIiAmJiByb3cudHlwZSAhPT0gXCJwcm9qZWN0XCIpIHtcbiAgICBmYWlsKHJvdywgYHR5cGUgbXVzdCBiZSBlbXB0eSAoYnVpbGQpLCBjb250ZW50IG9yIHByb2plY3QuIEl0IGlzIFwiJHtyb3cudHlwZX1cImApO1xuICB9XG4gIGlmIChyb3cudHlwZSA9PT0gXCJjb250ZW50XCIgJiYgcGxhY2UgIT09IFwic2hlbGZcIikge1xuICAgIGZhaWwocm93LCBcInR5cGUgY2FuIGJlIGNvbnRlbnQgb24gaXRlbXMgb2YgdGhlIHNoZWxmIG9ubHlcIik7XG4gIH1cbiAgaWYgKHJvdy50eXBlID09PSBcInByb2plY3RcIiAmJiBwbGFjZSAhPT0gXCJzaGVsZlwiICYmIHBsYWNlICE9PSBcImJhc2ljc1wiKSB7XG4gICAgZmFpbChyb3csIFwidHlwZSBjYW4gYmUgcHJvamVjdCBvbiBpdGVtcyBvZiB0aGUgc2l0ZSBiYXNpY3MgYW5kIHRoZSBzaGVsZiBvbmx5XCIpO1xuICB9XG4gIGlmIChwbGFjZSA9PT0gXCJiYXNpY3NcIikge1xuICAgIGNvbnN0IGZpeGVkID0gcHJvamVjdEJhc2ljSWRzLmluY2x1ZGVzKHJvdy5pZCkgPyBcInByb2plY3RcIiA6IFwiXCI7XG4gICAgaWYgKHJvdy50eXBlICE9PSBmaXhlZCkge1xuICAgICAgZmFpbChyb3csIGB0eXBlIGlzIGZpeGVkIGluIHRoZSBzaXRlIGJhc2ljczogJHtmaXhlZCA/IFwicHJvamVjdFwiIDogXCJlbXB0eSAoYnVpbGQpXCJ9YCk7XG4gICAgfVxuICAgIGlmIChvbmNlQmFzaWNJZHMuaW5jbHVkZXMocm93LmlkKSAmJiAocm93LnVuaXQgfHwgcm93Lm9wdGlvbikpIHtcbiAgICAgIGZhaWwocm93LCBcInVuaXQgYW5kIG9wdGlvbiBtdXN0IGJlIGVtcHR5OiBpdCBpcyBpbiBldmVyeSBlc3RpbWF0ZSBvbmNlXCIpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gcGxhY2U7XG59XG5mdW5jdGlvbiBncm91cE9mKHJvdywgcGxhY2UpIHtcbiAgaWYgKHBsYWNlID09PSBcImJhc2ljc1wiKVxuICAgIHJldHVybiBcInNpdGVcIjtcbiAgaWYgKHBsYWNlID09PSBcInNoZWxmXCIpXG4gICAgcmV0dXJuIHJvdy50eXBlID09PSBcImNvbnRlbnRcIiA/IFwiY29udGVudFwiIDogXCJmZWF0dXJlc1wiO1xuICByZXR1cm4gcGxhY2U7XG59XG5mdW5jdGlvbiBidWNrZXRPZihncm91cCwgdHlwZSA9IFwiXCIpIHtcbiAgaWYgKGdyb3VwID09PSBcImRlc2lnblwiKVxuICAgIHJldHVybiBcImRlc2lnblwiO1xuICBpZiAodHlwZSA9PT0gXCJwcm9qZWN0XCIpXG4gICAgcmV0dXJuIFwicHJvamVjdFwiO1xuICByZXR1cm4gZ3JvdXAgPT09IFwiY29udGVudFwiID8gXCJjb250ZW50XCIgOiBcImltcGxlbWVudGF0aW9uXCI7XG59XG5mdW5jdGlvbiBzdGF0dXNPZihyb3cpIHtcbiAgaWYgKGlzU291cmNlKHJvdy5pZCwgcm93LnBsYWNlKSAmJiByb3cuc3RhdHVzID09PSBcIlwiKSB7XG4gICAgZmFpbChyb3csIFwic3RhdHVzIG11c3QgYmUgc29vbiBvciBoaWRkZW46IGEgc291cmNlIG9mIHByb2R1Y3RzIGlzIGxpdmUgd2l0aCBpdHMgb3B0aW9ucywgYW5kIHRoaXMgb25lIGhhcyBub25lIHlldFwiKTtcbiAgfVxuICBpZiAocm93LnN0YXR1cyA9PT0gXCJcIilcbiAgICByZXR1cm4ge307XG4gIGlmICghaGFzU3RhdHVzKHJvdy5pZCkpIHtcbiAgICBmYWlsKHJvdywgXCJzdGF0dXMgY2FuIGJlIHNldCBvbiBpdGVtcyBvZiB0aGUgc2hlbGYsIHNvdXJjZXMgb2YgcHJvZHVjdHMgYW5kIHBhcnRzIGFkZGVkIG9uIHRoZWlyIG93bi4gVGhpcyBvbmUgaXMgYWx3YXlzIHNob3duXCIpO1xuICB9XG4gIGlmIChyb3cuc3RhdHVzID09PSBcInNvb25cIilcbiAgICByZXR1cm4geyBkaXNhYmxlZDogdHJ1ZSwgYmFkZ2U6IFwicGxhbm5lZFwiIH07XG4gIGlmIChyb3cuc3RhdHVzID09PSBcImhpZGRlblwiKVxuICAgIHJldHVybiB7IGhpZGRlbjogdHJ1ZSB9O1xuICBmYWlsKHJvdywgYHN0YXR1cyBtdXN0IGJlIGVtcHR5IChsaXZlKSwgc29vbiBvciBoaWRkZW4uIEl0IGlzIFwiJHtyb3cuc3RhdHVzfVwiYCk7XG59XG5mdW5jdGlvbiB0aWVyTWFyayhpdGVtLCBxdHkgPSBpdGVtLmluaXRpYWwpIHtcbiAgY29uc3QgZWRpdGlvbiA9IGl0ZW0ucnVsZS5hdChxdHkpLmVkaXRpb247XG4gIGlmIChlZGl0aW9uID09PSBcInByb2Zlc3Npb25hbFwiKVxuICAgIHJldHVybiBcIlByb1wiO1xuICByZXR1cm4gZWRpdGlvbiA9PT0gXCJlbnRlcnByaXNlXCIgPyBcIkVudFwiIDogdW5kZWZpbmVkO1xufVxuZnVuY3Rpb24gc3RlcHBlZFJ1bGUoc3RlcHMpIHtcbiAgY29uc3Qgc29ydGVkID0gWy4uLnN0ZXBzXS5zb3J0KChhLCBiKSA9PiBhLmF0IC0gYi5hdCk7XG4gIHJldHVybiB7XG4gICAgYXQocXR5KSB7XG4gICAgICBsZXQgZm91bmQgPSB7IGVkaXRpb246IFwic3RhcnRlclwiLCByZWFzb246IFwiXCIgfTtcbiAgICAgIGZvciAoY29uc3Qgc3RlcCBvZiBzb3J0ZWQpIHtcbiAgICAgICAgaWYgKHF0eSA+PSBzdGVwLmF0KVxuICAgICAgICAgIGZvdW5kID0geyBlZGl0aW9uOiBzdGVwLm5hbWUsIHJlYXNvbjogd2l0aFF0eShzdGVwLnJlYXNvbiwgcXR5KSB9O1xuICAgICAgfVxuICAgICAgcmV0dXJuIGZvdW5kO1xuICAgIH1cbiAgfTtcbn1cbnZhciBkZXNpZ25JbnB1dFVuaXQgPSBcImJ1aWxkIGFuZCBkZXNpZ24gaG91cnNcIjtcbnZhciBkZXNpZ25JbnB1dElkID0gKGlkKSA9PiBgJHtpZH0tZGVzaWduYDtcbmZ1bmN0aW9uIGRlc2lnbklucHV0VGlsZShpdGVtLCBjb2RlKSB7XG4gIHJldHVybiB7XG4gICAgLi4uaXRlbSxcbiAgICBpZDogZGVzaWduSW5wdXRJZChpdGVtLmlkKSxcbiAgICBjb2RlLFxuICAgIGRlc2lnbklucHV0OiB1bmRlZmluZWQsXG4gICAgZGVzaWduT2Y6IGl0ZW0uaWQsXG4gICAgc3VtbWFyeTogXCJcIixcbiAgICBidWNrZXQ6IFwiZGVzaWduXCIsXG4gICAgaW5pdGlhbDogMCxcbiAgICBydWxlOiBzdGVwcGVkUnVsZShbXSksXG4gICAgYmFkZ2U6IHVuZGVmaW5lZFxuICB9O1xufVxudmFyIHRlbXBsYXRlQ291bnRzID0ge1xuICBcImJsb2ctbGlzdFwiOiB7IGlkOiBcImJsb2ctbGlzdC1jb3VudFwiLCB1bml0OiBcInRlbXBsYXRlc1wiIH0sXG4gIFwiYmxvZy1wb3N0XCI6IHsgaWQ6IFwiYmxvZy1wb3N0LWNvdW50XCIsIHVuaXQ6IFwidGVtcGxhdGVzXCIgfSxcbiAgXCJibG9nLXJlY2VudFwiOiB7IGlkOiBcImJsb2ctcmVjZW50LWNvdW50XCIsIHVuaXQ6IFwidmVyc2lvbnNcIiB9XG59O1xuZnVuY3Rpb24gY291bnRUaWxlKGl0ZW0sIGlkLCB1bml0LCBjb2RlKSB7XG4gIHJldHVybiB7XG4gICAgaWQsXG4gICAgcGxhY2U6IGl0ZW0ucGxhY2UsXG4gICAgY29kZSxcbiAgICBsYWJlbDogaXRlbS5sYWJlbCxcbiAgICBncm91cDogaXRlbS5ncm91cCxcbiAgICBzdW1tYXJ5OiBcIlwiLFxuICAgIGJ1aWxkOiBub0J1aWxkLFxuICAgIGluY2x1ZGVkSW5CYXNlOiAwLFxuICAgIHVuaXQsXG4gICAgbWluOiAxLFxuICAgIG1heDogMTAwLFxuICAgIGluaXRpYWw6IDEsXG4gICAgc3RlcDogMSxcbiAgICBzdGVwcGVkOiB0cnVlLFxuICAgIGNvdW50czogaXRlbS5pZCxcbiAgICBydWxlOiBzdGVwcGVkUnVsZShbXSksXG4gICAgYnVja2V0OiBpdGVtLmJ1Y2tldCxcbiAgICBkZXNpZ246IG5vRGVzaWduXG4gIH07XG59XG5mdW5jdGlvbiBwbGFpblRpbGUocm93LCBjb2RlLCBydWxlcykge1xuICBpZiAoIXJvdy5pdGVtKVxuICAgIGZhaWwocm93LCBcIml0ZW0gaXMgZW1wdHlcIik7XG4gIGNvbnN0IHBsYWNlID0gcGxhY2VPZihyb3cpO1xuICBjb25zdCBncm91cCA9IGdyb3VwT2Yocm93LCBwbGFjZSk7XG4gIGNvbnN0IHdpdGhEZXNpZ24gPSByb3cudW5pdCA9PT0gZGVzaWduSW5wdXRVbml0O1xuICBjb25zdCB1bml0ID0gd2l0aERlc2lnbiA/IFwiaG91cnNcIiA6IHJvdy51bml0IHx8IHVuZGVmaW5lZDtcbiAgY29uc3QgaG91cklucHV0ID0gdW5pdCA9PT0gXCJob3Vyc1wiO1xuICBjb25zdCBtaW4gPSBob3VySW5wdXQgPyAwIDogMTtcbiAgY29uc3QgbWF4ID0gbnVtYmVyKHJvdywgXCJtYXhcIiwgdW5pdCA/IE51bWJlci5OYU4gOiAxKTtcbiAgY29uc3QgaW5pdGlhbCA9IG51bWJlcihyb3csIFwic3RhcnRcIiwgbWluKTtcbiAgaWYgKE51bWJlci5pc05hTihtYXgpKVxuICAgIGZhaWwocm93LCBcIm1heCBpcyBlbXB0eS4gQW4gaXRlbSB3aXRoIGEgdW5pdCBuZWVkcyBpdHMgaGlnaGVzdCBxdWFudGl0eVwiKTtcbiAgaWYgKCF1bml0ICYmIChtYXggIT09IDEgfHwgaW5pdGlhbCAhPT0gMSkpIHtcbiAgICBmYWlsKHJvdywgXCJzdGFydCBhbmQgbWF4IG5lZWQgYSB1bml0LCBzdWNoIGFzIHRlbXBsYXRlcyBvciBob3Vyc1wiKTtcbiAgfVxuICBpZiAobWluID4gbWF4KVxuICAgIGZhaWwocm93LCBgbWF4ICR7bWF4fSBpcyBsZXNzIHRoYW4gJHttaW59YCk7XG4gIGlmIChpbml0aWFsIDwgbWluIHx8IGluaXRpYWwgPiBtYXgpXG4gICAgZmFpbChyb3csIGBzdGFydCAke2luaXRpYWx9IGlzIG91dHNpZGUgJHttaW59IHRvICR7bWF4fWApO1xuICBpZiAoaG91cklucHV0KVxuICAgIGJsYW5rKHJvdywgaG91ckNvbHVtbnMsIFwiaXRzIGhvdXJzIGFyZSBlbnRlcmVkIGluIHRoZSBlc3RpbWF0ZVwiKTtcbiAgaWYgKHdpdGhEZXNpZ24gJiYgcm93LnR5cGUgIT09IFwiXCIpIHtcbiAgICBmYWlsKHJvdywgXCJ0eXBlIG11c3QgYmUgZW1wdHk6IGJ1aWxkIGFuZCBkZXNpZ24gaG91cnMgYXJlIGJ1aWxkIGhvdXJzIGFuZCBkZXNpZ24gaG91cnNcIik7XG4gIH1cbiAgY29uc3Qgc291cmNlID0gaXNTb3VyY2Uocm93LmlkLCBwbGFjZSk7XG4gIGNvbnN0IGxhYmVsID0gc291cmNlID8gYCR7cGxhY2VOYW1lLmNhdGFsb2d1ZX0gKCR7cm93Lml0ZW19KWAgOiByb3cuaXRlbTtcbiAgY29uc3QgcGFjayA9IG5lZWRzKHJvdywgXCJwYWNrYWdlXCIsIHJ1bGVQYWNrYWdlcyk7XG4gIGlmIChwYWNrKSB7XG4gICAgcnVsZXMucHVzaCh7XG4gICAgICB0aWxlSWQ6IHJvdy5pZCxcbiAgICAgIGF0OiBwYWNrLmF0ID8/IG1pbixcbiAgICAgIGV4YWN0OiBmYWxzZSxcbiAgICAgIHBhY2thZ2U6IHBhY2submFtZSxcbiAgICAgIHJlYXNvbjogcGFja2FnZVJlYXNvbihwYWNrLCBsYWJlbCwgXCJcIilcbiAgICB9KTtcbiAgfVxuICBjb25zdCB0aWVyID0gbmVlZHMocm93LCBcInRpZXJcIiwgcnVsZUVkaXRpb25zKTtcbiAgY29uc3QgcnVsZSA9IHN0ZXBwZWRSdWxlKHRpZXIgPyBbeyBuYW1lOiB0aWVyLm5hbWUsIGF0OiB0aWVyLmF0ID8/IG1pbiwgcmVhc29uOiBlZGl0aW9uUmVhc29uKHRpZXIsIGxhYmVsLCBcIlwiKSB9XSA6IFtdKTtcbiAgcmV0dXJuIHtcbiAgICBpZDogcm93LmlkLFxuICAgIHBsYWNlLFxuICAgIC4uLnNvdXJjZSA/IHsgc291cmNlOiByb3cuaXRlbSB9IDoge30sXG4gICAgY29kZSxcbiAgICBsYWJlbCxcbiAgICBncm91cCxcbiAgICBzdW1tYXJ5OiBjaGVja05vdGUocm93KSxcbiAgICBidWlsZDogaG91cklucHV0ID8gc2FtZSgxKSA6IGJ1aWxkUmF0ZShyb3cpLFxuICAgIGluY2x1ZGVkSW5CYXNlOiAwLFxuICAgIC4uLnVuaXQgPyB7IHVuaXQgfSA6IHt9LFxuICAgIG1pbixcbiAgICBtYXgsXG4gICAgaW5pdGlhbCxcbiAgICBzdGVwOiAxLFxuICAgIHN0ZXBwZWQ6ICEhdW5pdCAmJiAhaG91cklucHV0LFxuICAgIC4uLmhvdXJJbnB1dCA/IHsgaG91cklucHV0OiB0cnVlIH0gOiB7fSxcbiAgICAuLi53aXRoRGVzaWduID8geyBkZXNpZ25JbnB1dDogZGVzaWduSW5wdXRJZChyb3cuaWQpIH0gOiB7fSxcbiAgICAuLi5zdGF0dXNPZihyb3cpLFxuICAgIHJ1bGUsXG4gICAgYnVja2V0OiBidWNrZXRPZihncm91cCwgcm93LnR5cGUpLFxuICAgIGRlc2lnbjogZGVzaWduUmF0ZShyb3cpXG4gIH07XG59XG5mdW5jdGlvbiBtb2RlVGlsZShyb3dzLCBlbnRyeSwgcnVsZXMpIHtcbiAgY29uc3QgZmlyc3QgPSByb3dzWzBdO1xuICBjb25zdCB3cml0dGVuID0gKGNvbHVtbikgPT4gcm93cy5maW5kKChyb3cpID0+IHJvd1tjb2x1bW5dICE9PSBcIlwiKT8uW2NvbHVtbl0gPz8gXCJcIjtcbiAgY29uc3Qgc2hhcmVkID0gKGNvbHVtbikgPT4ge1xuICAgIGNvbnN0IHZhbHVlID0gd3JpdHRlbihjb2x1bW4pO1xuICAgIGNvbnN0IG90aGVyID0gcm93cy5maW5kKChyb3cpID0+IHJvd1tjb2x1bW5dICE9PSBcIlwiICYmIHJvd1tjb2x1bW5dICE9PSB2YWx1ZSk7XG4gICAgaWYgKG90aGVyKVxuICAgICAgZmFpbChvdGhlciwgYCR7Y29sdW1ufSBtdXN0IGJlIHRoZSBzYW1lIG9uIGV2ZXJ5IG9wdGlvbiBvZiB0aGUgaXRlbSwgb3IgZW1wdHlgKTtcbiAgICByZXR1cm4gdmFsdWU7XG4gIH07XG4gIGNvbnN0IHRhc2sgPSB7XG4gICAgLi4uZmlyc3QsXG4gICAgaXRlbTogc2hhcmVkKFwiaXRlbVwiKSxcbiAgICBwbGFjZTogc2hhcmVkKFwicGxhY2VcIiksXG4gICAgdHlwZTogc2hhcmVkKFwidHlwZVwiKSxcbiAgICBub3RlOiBmaXJzdC5ub3RlXG4gIH07XG4gIGlmICghdGFzay5pdGVtKVxuICAgIGZhaWwoZmlyc3QsIFwiaXRlbSBpcyBlbXB0eVwiKTtcbiAgY29uc3QgcGxhY2UgPSBwbGFjZU9mKHRhc2spO1xuICBjb25zdCBncm91cCA9IGdyb3VwT2YodGFzaywgcGxhY2UpO1xuICBjb25zdCBpc0NhdGFsb2d1ZSA9IGlzU291cmNlKGZpcnN0LmlkLCBwbGFjZSk7XG4gIGNvbnN0IGl0ZW1MYWJlbCA9IGlzQ2F0YWxvZ3VlID8gYCR7cGxhY2VOYW1lLmNhdGFsb2d1ZX0gKCR7dGFzay5pdGVtfSlgIDogdGFzay5pdGVtO1xuICBjb25zdCBuYW1lcyA9IG5ldyBTZXQ7XG4gIGxldCBzdGFydHMgPSBcIlwiO1xuICBmb3IgKGNvbnN0IHJvdyBvZiByb3dzKSB7XG4gICAgaWYgKCFyb3cub3B0aW9uKVxuICAgICAgZmFpbChyb3csIFwiZXZlcnkgcm93IG9mIGFuIGl0ZW0gd2l0aCBvcHRpb25zIG5lZWRzIGFuIG9wdGlvblwiKTtcbiAgICBpZiAobmFtZXMuaGFzKHJvdy5vcHRpb24pKVxuICAgICAgZmFpbChyb3csIFwidHdvIHJvd3Mgb2YgdGhlIGl0ZW0gaGF2ZSB0aGlzIG9wdGlvblwiKTtcbiAgICBpZiAocm93Lm9wdGlvbi5pbmNsdWRlcyhcInxcIikpXG4gICAgICBmYWlsKHJvdywgJ2FuIG9wdGlvbiBuYW1lIGNhbm5vdCBoYXZlIFwifFwiJyk7XG4gICAgbmFtZXMuYWRkKHJvdy5vcHRpb24pO1xuICAgIGlmICghW1wiXCIsIFwic29vblwiLCBcImhpZGRlblwiXS5pbmNsdWRlcyhyb3cuc3RhdHVzKSkge1xuICAgICAgZmFpbChyb3csIGBzdGF0dXMgbXVzdCBiZSBlbXB0eSAobGl2ZSksIHNvb24gb3IgaGlkZGVuLiBJdCBpcyBcIiR7cm93LnN0YXR1c31cImApO1xuICAgIH1cbiAgICBpZiAocm93LnN0YXJ0ICE9PSBcIlwiKSB7XG4gICAgICBpZiAocm93LnN0YXJ0ICE9PSBcIjFcIiB8fCBzdGFydHMpXG4gICAgICAgIGZhaWwocm93LCBcInN0YXJ0IGlzIDEgb24gdGhlIG9wdGlvbiBhbiBpdGVtIHN0YXJ0cyB3aXRoLCBhbmQgZW1wdHkgb24gdGhlIG90aGVyc1wiKTtcbiAgICAgIHN0YXJ0cyA9IHJvdy5vcHRpb247XG4gICAgfVxuICB9XG4gIGNvbnN0IHNob3duID0gcm93cy5maWx0ZXIoKHJvdykgPT4gcm93LnN0YXR1cyAhPT0gXCJoaWRkZW5cIik7XG4gIGNvbnN0IGxpdmUgPSBzaG93bi5maWx0ZXIoKHJvdykgPT4gcm93LnN0YXR1cyA9PT0gXCJcIik7XG4gIGlmICghaGFzU3RhdHVzKGZpcnN0LmlkKSAmJiBsaXZlLmxlbmd0aCA9PT0gMCkge1xuICAgIGZhaWwoZmlyc3QsIFwiYXQgbGVhc3Qgb25lIG9wdGlvbiBtdXN0IGJlIGxpdmU6IHRoZSBpdGVtIGlzIGFsd2F5cyBzaG93blwiKTtcbiAgfVxuICBjb25zdCBpdGVtU3RhdHVzID0gc2hvd24ubGVuZ3RoID09PSAwID8geyBoaWRkZW46IHRydWUgfSA6IGxpdmUubGVuZ3RoID09PSAwID8geyBkaXNhYmxlZDogdHJ1ZSwgYmFkZ2U6IFwicGxhbm5lZFwiIH0gOiB7fTtcbiAgbGV0IGluaXRpYWwgPSBzaG93bi5maW5kSW5kZXgoKHJvdykgPT4gcm93Lm9wdGlvbiA9PT0gc3RhcnRzICYmIHJvdy5zdGF0dXMgPT09IFwiXCIpICsgMTtcbiAgaWYgKCFpbml0aWFsKVxuICAgIGluaXRpYWwgPSBNYXRoLm1heCgxLCBzaG93bi5maW5kSW5kZXgoKHJvdykgPT4gcm93LnN0YXR1cyA9PT0gXCJcIikgKyAxKTtcbiAgY29uc3QgdGllcnMgPSBbXTtcbiAgY29uc3QgbW9kZXMgPSBzaG93bi5tYXAoKHJvdywgaW5kZXgpID0+IHtcbiAgICBibGFuayhyb3csIFtcIm1heFwiXSwgXCJhbiBvcHRpb24gaGFzIG5vIHF1YW50aXR5XCIpO1xuICAgIGlmIChyb3cudW5pdCAhPT0gXCJcIiAmJiByb3cudW5pdCAhPT0gXCJob3Vyc1wiKVxuICAgICAgZmFpbChyb3csIFwiYW4gb3B0aW9uJ3MgdW5pdCBpcyBlbXB0eSwgb3IgaG91cnMgd2hlbiBpdHMgaG91cnMgYXJlIGVudGVyZWRcIik7XG4gICAgY29uc3QgYXQgPSBpbmRleCArIDE7XG4gICAgY29uc3QgW2dyb3VwTmFtZSwgbGFiZWxdID0gcm93Lm9wdGlvbi5pbmNsdWRlcyhcIjogXCIpID8gcm93Lm9wdGlvbi5zcGxpdChcIjogXCIsIDIpIDogW3VuZGVmaW5lZCwgcm93Lm9wdGlvbl07XG4gICAgY29uc3QgcGFjayA9IG5lZWRzKHJvdywgXCJwYWNrYWdlXCIsIHJ1bGVQYWNrYWdlcyk7XG4gICAgY29uc3QgdGllciA9IG5lZWRzKHJvdywgXCJ0aWVyXCIsIHJ1bGVFZGl0aW9ucyk7XG4gICAgaWYgKHBhY2s/LmF0ICE9IG51bGwgfHwgdGllcj8uYXQgIT0gbnVsbCkge1xuICAgICAgZmFpbChyb3csIGBhbiBvcHRpb24ncyBwYWNrYWdlIGFuZCB0aWVyIGhhdmUgbm8gXCJmcm9tXCJgKTtcbiAgICB9XG4gICAgY29uc3QgbmFtZWQgPSAoY29sdW1uKSA9PiBzaG93bi5zb21lKChvdGhlcikgPT4gb3RoZXJbY29sdW1uXSAhPT0gcm93W2NvbHVtbl0pID8gbGFiZWwgOiBcIlwiO1xuICAgIGlmIChwYWNrKSB7XG4gICAgICBydWxlcy5wdXNoKHtcbiAgICAgICAgdGlsZUlkOiByb3cuaWQsXG4gICAgICAgIGF0LFxuICAgICAgICBleGFjdDogdHJ1ZSxcbiAgICAgICAgcGFja2FnZTogcGFjay5uYW1lLFxuICAgICAgICByZWFzb246IHBhY2thZ2VSZWFzb24ocGFjaywgaXRlbUxhYmVsLCBuYW1lZChcInBhY2thZ2VcIikpXG4gICAgICB9KTtcbiAgICB9XG4gICAgdGllcnMucHVzaCh0aWVyID8geyBlZGl0aW9uOiB0aWVyLm5hbWUsIHJlYXNvbjogZWRpdGlvblJlYXNvbih0aWVyLCBpdGVtTGFiZWwsIG5hbWVkKFwidGllclwiKSkgfSA6IHsgZWRpdGlvbjogXCJzdGFydGVyXCIsIHJlYXNvbjogXCJcIiB9KTtcbiAgICBjb25zdCBkZXRhaWwgPSBjaGVja05vdGUocm93KTtcbiAgICBjb25zdCB2YWx1ZSA9IGVudHJ5Lm9wdGlvbnMuaW5kZXhPZihyb3cub3B0aW9uKSArIDE7XG4gICAgcmV0dXJuIHtcbiAgICAgIGxhYmVsLFxuICAgICAgYnVpbGQ6IHJvdy51bml0ID09PSBcImhvdXJzXCIgPyBub0J1aWxkIDogYnVpbGRSYXRlKHJvdyksXG4gICAgICAuLi5kZXRhaWwgPyB7IGRldGFpbCB9IDoge30sXG4gICAgICAuLi5ncm91cE5hbWUgPyB7IGdyb3VwOiBncm91cE5hbWUgfSA6IHt9LFxuICAgICAgLi4ucm93LnVuaXQgPT09IFwiaG91cnNcIiA/IHsgY3VzdG9tSG91cnM6IHRydWUgfSA6IHt9LFxuICAgICAgLi4ucm93LnN0YXR1cyA9PT0gXCJzb29uXCIgPyB7IGRpc2FibGVkOiB0cnVlIH0gOiB7fSxcbiAgICAgIHZhbHVlLFxuICAgICAgZGVzaWduOiBkZXNpZ25SYXRlKHJvdylcbiAgICB9O1xuICB9KTtcbiAgY29uc3QgbGV2ZWwgPSAocXR5KSA9PiBNYXRoLm1pbihtb2Rlcy5sZW5ndGgsIE1hdGgubWF4KDEsIE1hdGgucm91bmQocXR5KSkpIC0gMTtcbiAgY29uc3QgcnVsZSA9IHtcbiAgICBhdDogKHF0eSkgPT4gdGllcnNbbGV2ZWwocXR5KV0gPz8geyBlZGl0aW9uOiBcInN0YXJ0ZXJcIiwgcmVhc29uOiBcIlwiIH1cbiAgfTtcbiAgcmV0dXJuIHtcbiAgICBpZDogZmlyc3QuaWQsXG4gICAgcGxhY2UsXG4gICAgLi4uaXNDYXRhbG9ndWUgPyB7IHNvdXJjZTogdGFzay5pdGVtIH0gOiB7fSxcbiAgICBjb2RlOiBlbnRyeS5jb2RlLFxuICAgIGxhYmVsOiBpdGVtTGFiZWwsXG4gICAgZ3JvdXAsXG4gICAgc3VtbWFyeTogbW9kZXNbMF0/LmRldGFpbCA/PyBcIlwiLFxuICAgIGJ1aWxkOiBub0J1aWxkLFxuICAgIGluY2x1ZGVkSW5CYXNlOiAwLFxuICAgIG1pbjogMSxcbiAgICBtYXg6IE1hdGgubWF4KDEsIG1vZGVzLmxlbmd0aCksXG4gICAgaW5pdGlhbCxcbiAgICBzdGVwOiAxLFxuICAgIHN0ZXBwZWQ6IGZhbHNlLFxuICAgIC4uLml0ZW1TdGF0dXMsXG4gICAgbW9kZXMsXG4gICAgcnVsZSxcbiAgICBidWNrZXQ6IGJ1Y2tldE9mKGdyb3VwLCB0YXNrLnR5cGUpLFxuICAgIGRlc2lnbjogbm9EZXNpZ25cbiAgfTtcbn1cbmZ1bmN0aW9uIHJ1bGUocnVsZXMsIG5hbWUpIHtcbiAgY29uc3QgdGV4dCA9IHJ1bGVzW25hbWVdO1xuICBjb25zdCB2YWx1ZSA9IE51bWJlcih0ZXh0KTtcbiAgaWYgKHRleHQgPT09IFwiXCIgfHwgIU51bWJlci5pc0ludGVnZXIodmFsdWUpIHx8IHZhbHVlIDwgMCkge1xuICAgIHRocm93IG5ldyBFcnJvcihgUnVsZSAke25hbWV9IG11c3QgYmUgYSB3aG9sZSBudW1iZXIsIDAgb3IgbW9yZS4gSXQgaXMgXCIke3RleHR9XCJgKTtcbiAgfVxuICByZXR1cm4gdmFsdWU7XG59XG5mdW5jdGlvbiBkaXNjb3VudFJ1bGVzKHJ1bGVzKSB7XG4gIGNvbnN0IGJhbmRzID0gW107XG4gIGNvbnN0IHN0ZXBzID0gW1xuICAgIHsgZnJvbTogbnVsbCwgcGVyY2VudDogXCJhaS1kaXNjb3VudC1wZXJjZW50XCIgfSxcbiAgICB7IGZyb206IFwiYWktZGlzY291bnQtYmFuZC0yLWZyb21cIiwgcGVyY2VudDogXCJhaS1kaXNjb3VudC1iYW5kLTItcGVyY2VudFwiIH0sXG4gICAgeyBmcm9tOiBcImFpLWRpc2NvdW50LWJhbmQtMy1mcm9tXCIsIHBlcmNlbnQ6IFwiYWktZGlzY291bnQtYmFuZC0zLXBlcmNlbnRcIiB9XG4gIF07XG4gIGZvciAoY29uc3Qgc3RlcCBvZiBzdGVwcykge1xuICAgIGNvbnN0IGJlZm9yZSA9IGJhbmRzLmF0KC0xKTtcbiAgICBjb25zdCBmcm9tID0gc3RlcC5mcm9tID8gcnVsZShydWxlcywgc3RlcC5mcm9tKSA6IDA7XG4gICAgaWYgKHN0ZXAuZnJvbSAmJiBiZWZvcmUgJiYgZnJvbSA8PSBiZWZvcmUuZnJvbSkge1xuICAgICAgY29uc3QgYWZ0ZXIgPSBiZWZvcmUuZnJvbSA9PT0gMCA/IFwiYWJvdmUgMFwiIDogXCJwYXN0IHRoZSBiYW5kIGJlZm9yZVwiO1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBSdWxlICR7c3RlcC5mcm9tfSBtdXN0IGJlIG1vcmUgdGhhbiAke2JlZm9yZS5mcm9tfTogJHthZnRlcn0uIEl0IGlzICR7ZnJvbX1gKTtcbiAgICB9XG4gICAgY29uc3QgcGVyY2VudCA9IHJ1bGUocnVsZXMsIHN0ZXAucGVyY2VudCk7XG4gICAgY29uc3QgbGVhc3QgPSBiZWZvcmU/LnBlcmNlbnQgPz8gMDtcbiAgICBpZiAocGVyY2VudCA8IGxlYXN0IHx8IHBlcmNlbnQgPiAxMDApIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihgUnVsZSAke3N0ZXAucGVyY2VudH0gbXVzdCBiZSAke2xlYXN0fSB0byAxMDA6IGF0IGxlYXN0IHRoZSBiYW5kIGJlZm9yZS4gSXQgaXMgJHtwZXJjZW50fWApO1xuICAgIH1cbiAgICBiYW5kcy5wdXNoKHsgZnJvbSwgcGVyY2VudCB9KTtcbiAgfVxuICByZXR1cm4gYmFuZHM7XG59XG5mdW5jdGlvbiByb3VuZHNUaWxlKGlkLCBjb2RlLCBsYWJlbCwgdW5pdCwgaW5jbHVkZWQsIG1heCwgZWFjaCwgc3VtbWFyeSkge1xuICBpZiAoaW5jbHVkZWQgPCAxIHx8IGluY2x1ZGVkID4gbWF4KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGAke2xhYmVsfTogJHtpbmNsdWRlZH0gJHt1bml0fSBpbmNsdWRlZCBtdXN0IGJlIDEgdG8gJHttYXh9YCk7XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBpZCxcbiAgICBwbGFjZTogXCJkZXNpZ25cIixcbiAgICBjb2RlLFxuICAgIGxhYmVsLFxuICAgIGdyb3VwOiBcImRlc2lnblwiLFxuICAgIHN1bW1hcnksXG4gICAgYnVpbGQ6IHNhbWUoZWFjaCksXG4gICAgaW5jbHVkZWRJbkJhc2U6IGluY2x1ZGVkLFxuICAgIHVuaXQsXG4gICAgbWluOiBpbmNsdWRlZCxcbiAgICBtYXgsXG4gICAgaW5pdGlhbDogaW5jbHVkZWQsXG4gICAgc3RlcDogMSxcbiAgICBzdGVwcGVkOiB0cnVlLFxuICAgIHJ1bGU6IHN0ZXBwZWRSdWxlKFtdKSxcbiAgICBidWNrZXQ6IFwiZGVzaWduXCIsXG4gICAgZGVzaWduOiBub0Rlc2lnblxuICB9O1xufVxuZnVuY3Rpb24gY2hvaWNlVGlsZShpZCwgY29kZSwgbGFiZWwsIHN1bW1hcnkpIHtcbiAgcmV0dXJuIHtcbiAgICBpZCxcbiAgICBwbGFjZTogXCJkZXNpZ25cIixcbiAgICBjb2RlLFxuICAgIGxhYmVsLFxuICAgIGdyb3VwOiBcImRlc2lnblwiLFxuICAgIHN1bW1hcnksXG4gICAgYnVpbGQ6IG5vQnVpbGQsXG4gICAgaW5jbHVkZWRJbkJhc2U6IDAsXG4gICAgbWluOiAxLFxuICAgIG1heDogMSxcbiAgICBpbml0aWFsOiAxLFxuICAgIHN0ZXA6IDEsXG4gICAgc3RlcHBlZDogZmFsc2UsXG4gICAgcnVsZTogc3RlcHBlZFJ1bGUoW10pLFxuICAgIGJ1Y2tldDogXCJkZXNpZ25cIixcbiAgICBkZXNpZ246IG5vRGVzaWduXG4gIH07XG59XG52YXIgcm91bmRzTm90ZSA9IChpbmNsdWRlZCwgZWFjaCkgPT4gYCR7aW5jbHVkZWR9IGluY2x1ZGVkLCB0aGVuICR7ZWFjaH1oIGVhY2hgO1xuZnVuY3Rpb24gcnVsZVBhY2thZ2UocnVsZXMsIG5hbWUpIHtcbiAgY29uc3QgdGV4dCA9IHJ1bGVzW25hbWVdLnRyaW0oKTtcbiAgaWYgKHRleHQgPT09IFwiXCIpXG4gICAgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGZvdW5kID0gcnVsZVBhY2thZ2VzLmZpbmQoKGl0ZW0pID0+IGl0ZW0gPT09IHRleHQpO1xuICBpZiAoIWZvdW5kKVxuICAgIHRocm93IG5ldyBFcnJvcihgUnVsZSAke25hbWV9IG11c3QgYmUgZ3Jvd3RoLCBwbGF0Zm9ybSBvciBlbXB0eS4gSXQgaXMgXCIke3RleHR9XCJgKTtcbiAgcmV0dXJuIGZvdW5kO1xufVxuZnVuY3Rpb24gcnVsZVRpbGVzKHJ1bGVzLCBjb2RlT2YsIHBhY2thZ2VzKSB7XG4gIGNvbnN0IHZhcmlhbnRzID0gcnVsZShydWxlcywgXCJhaS12YXJpYW50cy1pbmNsdWRlZFwiKTtcbiAgY29uc3QgaW5jbHVkZWQgPSBydWxlKHJ1bGVzLCBcImxhbmd1YWdlcy1pbmNsdWRlZFwiKTtcbiAgY29uc3Qgc2Vjb25kID0gcnVsZShydWxlcywgXCJsYW5ndWFnZXMtc2Vjb25kXCIpO1xuICBjb25zdCBlYWNoID0gcnVsZShydWxlcywgXCJsYW5ndWFnZXMtZWFjaFwiKTtcbiAgY29uc3QgbGFuZ3VhZ2VzTWF4ID0gcnVsZShydWxlcywgXCJsYW5ndWFnZXMtbWF4XCIpO1xuICBjb25zdCBncm93dGhGcm9tID0gcnVsZShydWxlcywgXCJsYW5ndWFnZXMtZ3Jvd3RoLWZyb21cIik7XG4gIGNvbnN0IHByb2Zlc3Npb25hbEZyb20gPSBydWxlKHJ1bGVzLCBcImxhbmd1YWdlcy1wcm9mZXNzaW9uYWwtZnJvbVwiKTtcbiAgaWYgKGluY2x1ZGVkIDwgMSB8fCBpbmNsdWRlZCA+IGxhbmd1YWdlc01heCkge1xuICAgIHRocm93IG5ldyBFcnJvcihgTGFuZ3VhZ2VzOiAke2luY2x1ZGVkfSBpbmNsdWRlZCBtdXN0IGJlIDEgdG8gJHtsYW5ndWFnZXNNYXh9YCk7XG4gIH1cbiAgcGFja2FnZXMucHVzaCh7XG4gICAgdGlsZUlkOiBcImxhbmd1YWdlc1wiLFxuICAgIGF0OiBncm93dGhGcm9tLFxuICAgIGV4YWN0OiBmYWxzZSxcbiAgICBwYWNrYWdlOiBcImdyb3d0aFwiLFxuICAgIHJlYXNvbjogKHF0eSkgPT4gYCR7cXR5fSBsYW5ndWFnZXNgXG4gIH0pO1xuICBjb25zdCBsYW5ndWFnZVJ1bGUgPSBzdGVwcGVkUnVsZShbXG4gICAge1xuICAgICAgbmFtZTogXCJwcm9mZXNzaW9uYWxcIixcbiAgICAgIGF0OiBwcm9mZXNzaW9uYWxGcm9tLFxuICAgICAgcmVhc29uOiBcIntxdHl9IGxhbmd1YWdlcyBuZWVkIENvbnRlbnQgSHViIFByb2Zlc3Npb25hbFwiXG4gICAgfVxuICBdKTtcbiAgY29uc3QgZGVzaWducyA9IGRlc2lnbkNob2ljZXMuZmxhdE1hcCgoY2hvaWNlKSA9PiB7XG4gICAgY29uc3QgbmVlZHMgPSBydWxlUGFja2FnZShydWxlcywgYCR7Y2hvaWNlLmtpbmR9LXBhY2thZ2VgKTtcbiAgICBpZiAobmVlZHMpIHtcbiAgICAgIHBhY2thZ2VzLnB1c2goe1xuICAgICAgICB0aWxlSWQ6IGNob2ljZS5pZCxcbiAgICAgICAgYXQ6IDEsXG4gICAgICAgIGV4YWN0OiBmYWxzZSxcbiAgICAgICAgcGFja2FnZTogbmVlZHMsXG4gICAgICAgIHJlYXNvbjogKCkgPT4gY2hvaWNlLm5hbWVcbiAgICAgIH0pO1xuICAgIH1cbiAgICBjb25zdCBkZXNpZ24gPSBjaG9pY2Uua2luZCA9PT0gXCJhaVwiID8gcm91bmRzVGlsZShjaG9pY2UuaWQsIGNvZGVPZihjaG9pY2UuaWQpLCBjaG9pY2UubmFtZSwgXCJ2YXJpYW50c1wiLCB2YXJpYW50cywgcnVsZShydWxlcywgXCJhaS12YXJpYW50cy1tYXhcIiksIDAsIGNob2ljZS5ub3RlKSA6IGNob2ljZVRpbGUoY2hvaWNlLmlkLCBjb2RlT2YoY2hvaWNlLmlkKSwgY2hvaWNlLm5hbWUsIGNob2ljZS5ub3RlKTtcbiAgICBpZiAoY2hvaWNlLmtpbmQgPT09IFwibm9uZVwiIHx8ICFjaG9pY2UuZmVlZGJhY2tJZClcbiAgICAgIHJldHVybiBbZGVzaWduXTtcbiAgICBjb25zdCByb3VuZHMgPSBydWxlKHJ1bGVzLCBgJHtjaG9pY2Uua2luZH0tZmVlZGJhY2staW5jbHVkZWRgKTtcbiAgICBjb25zdCBlYWNoID0gcnVsZShydWxlcywgYCR7Y2hvaWNlLmtpbmR9LWZlZWRiYWNrLWVhY2hgKTtcbiAgICBjb25zdCBmZWVkYmFjayA9IHJvdW5kc1RpbGUoY2hvaWNlLmZlZWRiYWNrSWQsIGNvZGVPZihjaG9pY2UuZmVlZGJhY2tJZCksIGNob2ljZS5mZWVkYmFja05hbWUgPz8gYCR7Y2hvaWNlLmxhYmVsfSBmZWVkYmFja2AsIFwicm91bmRzXCIsIHJvdW5kcywgcnVsZShydWxlcywgYCR7Y2hvaWNlLmtpbmR9LWZlZWRiYWNrLW1heGApLCBlYWNoLCByb3VuZHNOb3RlKHJvdW5kcywgZWFjaCkpO1xuICAgIHJldHVybiBbZGVzaWduLCBmZWVkYmFja107XG4gIH0pO1xuICByZXR1cm4gW1xuICAgIC4uLmRlc2lnbnMsXG4gICAge1xuICAgICAgaWQ6IFwibGFuZ3VhZ2VzXCIsXG4gICAgICBwbGFjZTogXCJiYXNpY3NcIixcbiAgICAgIGNvZGU6IGNvZGVPZihcImxhbmd1YWdlc1wiKSxcbiAgICAgIGxhYmVsOiBcIkxhbmd1YWdlc1wiLFxuICAgICAgZ3JvdXA6IFwibGFuZ3VhZ2VzXCIsXG4gICAgICBzdW1tYXJ5OiBgJHtpbmNsdWRlZCA9PT0gMSA/IFwiT25lIGluY2x1ZGVkLCAybmRcIiA6IGAke2luY2x1ZGVkfSBpbmNsdWRlZCwgdGhlIG5leHRgfSBpcyAke3NlY29uZH1oLCB0aGVuICR7ZWFjaH1oIGVhY2hgLFxuICAgICAgYnVpbGQ6IHNhbWUoZWFjaCksXG4gICAgICBpbmNsdWRlZEluQmFzZTogaW5jbHVkZWQsXG4gICAgICBmaXJzdFVuaXRIb3Vyczogc2Vjb25kLFxuICAgICAgdW5pdDogXCJsYW5ndWFnZXNcIixcbiAgICAgIG1pbjogMSxcbiAgICAgIG1heDogbGFuZ3VhZ2VzTWF4LFxuICAgICAgaW5pdGlhbDogMSxcbiAgICAgIHN0ZXA6IDEsXG4gICAgICBzdGVwcGVkOiB0cnVlLFxuICAgICAgcnVsZTogbGFuZ3VhZ2VSdWxlLFxuICAgICAgYnVja2V0OiBcImltcGxlbWVudGF0aW9uXCIsXG4gICAgICBkZXNpZ246IG5vRGVzaWduXG4gICAgfVxuICBdO1xufVxuZnVuY3Rpb24gcGFnZVJ1bGUocnVsZXMpIHtcbiAgY29uc3QgbWF4ID0gcnVsZShydWxlcywgXCJwYWdlcy1tYXhcIik7XG4gIGNvbnN0IGluaXRpYWwgPSBydWxlKHJ1bGVzLCBcInBhZ2VzLXN0YXJ0XCIpO1xuICBjb25zdCBmcm9tID0gcnVsZShydWxlcywgXCJwYWdlcy1wcm9mZXNzaW9uYWwtZnJvbVwiKTtcbiAgaWYgKGluaXRpYWwgPCAxIHx8IGluaXRpYWwgPiBtYXgpXG4gICAgdGhyb3cgbmV3IEVycm9yKGBSdWxlIHBhZ2VzLXN0YXJ0ICR7aW5pdGlhbH0gaXMgb3V0c2lkZSAxIHRvICR7bWF4fWApO1xuICBpZiAoZnJvbSA8PSBpbml0aWFsIHx8IGZyb20gPiBtYXgpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYFJ1bGUgcGFnZXMtcHJvZmVzc2lvbmFsLWZyb20gJHtmcm9tfSBtdXN0IGJlICR7aW5pdGlhbCArIDF9IHRvICR7bWF4fTogYWJvdmUgcGFnZXMtc3RhcnQsIHVwIHRvIHBhZ2VzLW1heGApO1xuICB9XG4gIHJldHVybiB7IG1pbjogMSwgbWF4LCBpbml0aWFsLCBzdGVwczogW3sgZWRpdGlvbjogXCJwcm9mZXNzaW9uYWxcIiwgYXQ6IGZyb20gfV0gfTtcbn1cbmZ1bmN0aW9uIGJ1aWxkQ2F0YWxvZyhyb3dzLCBydWxlcywgY29kZXMpIHtcbiAgY29uc3QgYnlJZCA9IG5ldyBNYXA7XG4gIGZvciAoY29uc3Qgcm93IG9mIHJvd3MpIHtcbiAgICBpZiAoIXJvdy5pZClcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIkEgcm93IGhhcyBubyBpZFwiKTtcbiAgICBpZiAocnVsZVRpbGVJZHMuaW5jbHVkZXMocm93LmlkKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGAke3Jvdy5pZH0gY2Fubm90IGJlIGFuIGlkOiBpdCBpcyBtYWRlIGZyb20gdGhlIHJ1bGVzYCk7XG4gICAgfVxuICAgIGNvbnN0IGxpc3QgPSBieUlkLmdldChyb3cuaWQpO1xuICAgIGlmIChsaXN0KVxuICAgICAgbGlzdC5wdXNoKHJvdyk7XG4gICAgZWxzZVxuICAgICAgYnlJZC5zZXQocm93LmlkLCBbcm93XSk7XG4gIH1cbiAgY29uc3QgbGlua2VkID0gcm93cy5maWx0ZXIoKHJvdykgPT4gIWJhc2ljc1RpbGVJZHMuc29tZSgoaWQpID0+IGlkID09PSByb3cuaWQpKTtcbiAgY29uc3QgbWVyZ2VkID0gd2l0aENvZGVzKGNvZGVzLCBbXG4gICAgLi4ubGlua2VkLmZsYXRNYXAoKHJvdykgPT4gW1xuICAgICAgeyBpZDogcm93LmlkLCBvcHRpb246IHJvdy5vcHRpb24gfSxcbiAgICAgIC4uLnJvdy51bml0ID09PSBkZXNpZ25JbnB1dFVuaXQgPyBbeyBpZDogZGVzaWduSW5wdXRJZChyb3cuaWQpLCBvcHRpb246IFwiXCIgfV0gOiBbXSxcbiAgICAgIC4uLnRlbXBsYXRlQ291bnRzW3Jvdy5pZF0gPyBbeyBpZDogdGVtcGxhdGVDb3VudHNbcm93LmlkXT8uaWQgPz8gXCJcIiwgb3B0aW9uOiBcIlwiIH1dIDogW11cbiAgICBdKSxcbiAgICAuLi5ydWxlVGlsZUlkcy5tYXAoKGlkKSA9PiAoeyBpZCwgb3B0aW9uOiBcIlwiIH0pKSxcbiAgICAuLi5yb3dzLmZpbHRlcigocm93KSA9PiBiYXNpY3NUaWxlSWRzLnNvbWUoKGlkKSA9PiBpZCA9PT0gcm93LmlkKSkubWFwKChyb3cpID0+ICh7IGlkOiByb3cuaWQsIG9wdGlvbjogcm93Lm9wdGlvbiB9KSlcbiAgXSk7XG4gIGNvbnN0IGVudHJ5T2YgPSBuZXcgTWFwKG1lcmdlZC5tYXAoKGVudHJ5KSA9PiBbZW50cnkuaWQsIGVudHJ5XSkpO1xuICBjb25zdCBjb2RlT2YgPSAoaWQpID0+IGVudHJ5T2YuZ2V0KGlkKT8uY29kZSA/PyAwO1xuICBjb25zdCBwYWNrYWdlUnVsZXMgPSBbXTtcbiAgY29uc3QgbGlzdCA9IHJ1bGVUaWxlcyhydWxlcywgY29kZU9mLCBwYWNrYWdlUnVsZXMpO1xuICBmb3IgKGNvbnN0IFtpZCwgb3duXSBvZiBieUlkKSB7XG4gICAgY29uc3QgZmlyc3QgPSBvd25bMF07XG4gICAgaWYgKG93bi5sZW5ndGggPiAxICYmIG93bi5zb21lKChyb3cpID0+ICFyb3cub3B0aW9uKSkge1xuICAgICAgZmFpbChmaXJzdCwgYCR7aWR9IGhhcyAke293bi5sZW5ndGh9IHJvd3MuIEFuIGl0ZW0gaGFzIG9uZSByb3csIG9yIG9uZSBmb3IgZWFjaCBvcHRpb25gKTtcbiAgICB9XG4gICAgY29uc3QgZW50cnkgPSBlbnRyeU9mLmdldChpZCk7XG4gICAgY29uc3QgaXRlbSA9IGZpcnN0Lm9wdGlvbiA/IG1vZGVUaWxlKG93biwgZW50cnksIHBhY2thZ2VSdWxlcykgOiBwbGFpblRpbGUoZmlyc3QsIGVudHJ5LmNvZGUsIHBhY2thZ2VSdWxlcyk7XG4gICAgbGlzdC5wdXNoKGl0ZW0pO1xuICAgIGlmIChpdGVtLmRlc2lnbklucHV0KSB7XG4gICAgICBpZiAoYnlJZC5oYXMoaXRlbS5kZXNpZ25JbnB1dCkpIHtcbiAgICAgICAgZmFpbChmaXJzdCwgYCR7aXRlbS5kZXNpZ25JbnB1dH0gY2Fubm90IGJlIGFuIGlkOiBpdCBob2xkcyAke2lkfSdzIGRlc2lnbiBob3Vyc2ApO1xuICAgICAgfVxuICAgICAgbGlzdC5wdXNoKGRlc2lnbklucHV0VGlsZShpdGVtLCBjb2RlT2YoaXRlbS5kZXNpZ25JbnB1dCkpKTtcbiAgICB9XG4gICAgY29uc3QgY291bnQgPSB0ZW1wbGF0ZUNvdW50c1tpZF07XG4gICAgaWYgKGNvdW50KSB7XG4gICAgICBpZiAoYnlJZC5oYXMoY291bnQuaWQpKVxuICAgICAgICBmYWlsKGZpcnN0LCBgJHtjb3VudC5pZH0gY2Fubm90IGJlIGFuIGlkOiBpdCBob2xkcyBob3cgbWFueSAke2lkfSB0aGVyZSBhcmVgKTtcbiAgICAgIGl0ZW0uY291bnRlZEJ5ID0gY291bnQuaWQ7XG4gICAgICBsaXN0LnB1c2goY291bnRUaWxlKGl0ZW0sIGNvdW50LmlkLCBjb3VudC51bml0LCBjb2RlT2YoY291bnQuaWQpKSk7XG4gICAgfVxuICB9XG4gIGNvbnN0IHRpbGVCeUlkID0gbmV3IE1hcChsaXN0Lm1hcCgoaXRlbSkgPT4gW2l0ZW0uaWQsIGl0ZW1dKSk7XG4gIGZvciAoY29uc3QgaXRlbSBvZiBsaXN0KSB7XG4gICAgY29uc3Qgb3duZXIgPSBpdGVtLmNvdW50cyA/IG93bmVyT2YoaXRlbS5jb3VudHMpIDogdW5kZWZpbmVkO1xuICAgIGNvbnN0IG1vc3QgPSBvd25lciA/IHRpbGVCeUlkLmdldChvd25lcik/Lm1heCA6IHVuZGVmaW5lZDtcbiAgICBpZiAobW9zdCAhPT0gdW5kZWZpbmVkKVxuICAgICAgaXRlbS5tYXggPSBtb3N0O1xuICB9XG4gIGNvbnN0IGJ5Q29kZSA9IG5ldyBNYXA7XG4gIGZvciAoY29uc3QgaXRlbSBvZiBsaXN0KSB7XG4gICAgY29uc3QgdGFrZW4gPSBieUNvZGUuZ2V0KGl0ZW0uY29kZSk7XG4gICAgaWYgKHRha2VuKVxuICAgICAgdGhyb3cgbmV3IEVycm9yKGAke2l0ZW0ubGFiZWx9IGFuZCAke3Rha2VuLmxhYmVsfSBoYXZlIHRoZSBzYW1lIGNvZGUsICR7aXRlbS5jb2RlfWApO1xuICAgIGJ5Q29kZS5zZXQoaXRlbS5jb2RlLCBpdGVtKTtcbiAgICBmb3IgKGNvbnN0IG5hbWUgb2YgZGVzaWduS2luZHMubWFwKChraW5kKSA9PiBgJHtraW5kfS0ke2l0ZW0uaWR9YCkpIHtcbiAgICAgIGlmICh0aWxlQnlJZC5oYXMobmFtZSkpXG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgJHtpdGVtLmlkfSBjYW5ub3QgYmUgYW4gaWQ6ICR7bmFtZX0gaXMgb25lIGFscmVhZHlgKTtcbiAgICB9XG4gIH1cbiAgZm9yIChjb25zdCBpZCBvZiBuZWVkZWRJZHMpIHtcbiAgICBpZiAoIXRpbGVCeUlkLmhhcyhpZCkpXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYFRoZSB0YWJsZSBoYXMgbm8gJHtpZH0gcm93LiBUaGUgcGFnZSBpcyBidWlsdCBhcm91bmQgaXRgKTtcbiAgfVxuICBmb3IgKGNvbnN0IFtpZCwgcGFydHNdIG9mIE9iamVjdC5lbnRyaWVzKHBhcnRzT2YpKSB7XG4gICAgaWYgKCF0aWxlQnlJZC5oYXMoaWQpKVxuICAgICAgY29udGludWU7XG4gICAgZm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSB7XG4gICAgICBpZiAoIXRpbGVCeUlkLmhhcyhwYXJ0KSlcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBUaGUgdGFibGUgaGFzICR7aWR9IGFuZCBub3QgaXRzIHBhcnQsICR7cGFydH1gKTtcbiAgICB9XG4gIH1cbiAgZm9yIChjb25zdCBbaWQsIG93bl0gb2YgYnlJZCkge1xuICAgIGNvbnN0IGZpcnN0ID0gb3duWzBdO1xuICAgIGNvbnN0IGJsb2NraW5nID0gYmxvY2tpbmdPcHRpb24oaWQsIGZpcnN0LnBsYWNlKTtcbiAgICBpZiAoYmxvY2tpbmcgJiYgZmlyc3Qub3B0aW9uICYmICFvd24uc29tZSgocm93KSA9PiByb3cub3B0aW9uID09PSBibG9ja2luZy5vcHRpb24pKSB7XG4gICAgICBjb25zdCBwYXJ0ID0gdGlsZUJ5SWQuZ2V0KGJsb2NraW5nLnBhcnQpPy5sYWJlbCA/PyBibG9ja2luZy5wYXJ0O1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGAke2ZpcnN0Lml0ZW0gfHwgaWR9OiBvbmUgb3B0aW9uIG11c3QgYmUgY2FsbGVkICR7YmxvY2tpbmcub3B0aW9ufTogYnkgdGhhdCBuYW1lLCBpdCBibG9ja3MgJHtwYXJ0fWApO1xuICAgIH1cbiAgfVxuICBpZiAodGlsZUJ5SWQuaGFzKFwidmFyaWFudHNcIikpXG4gICAgdGhyb3cgbmV3IEVycm9yKFwidmFyaWFudHMgY2Fubm90IGJlIGFuIGlkXCIpO1xuICBmb3IgKGNvbnN0IGlkIG9mIE9iamVjdC52YWx1ZXMobWFkZUxpbmVJZHMpKSB7XG4gICAgY29uc3QgaXRlbSA9IHRpbGVCeUlkLmdldChpZCk7XG4gICAgaWYgKGl0ZW0pXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYCR7aXRlbS5sYWJlbH06ICR7aWR9IGNhbm5vdCBiZSBhbiBpZDogaXQgaXMgYSBsaW5lIHRoZSBlc3RpbWF0ZSBtYWtlc2ApO1xuICB9XG4gIGNvbnN0IHJ1bGVDb2RlID0gKGl0ZW0pID0+IHRpbGVCeUlkLmdldChpdGVtLnRpbGVJZCk/LmNvZGUgPz8gMDtcbiAgcGFja2FnZVJ1bGVzLnNvcnQoKGEsIGIpID0+IHJ1bGVDb2RlKGEpIC0gcnVsZUNvZGUoYikgfHwgYS5hdCAtIGIuYXQpO1xuICByZXR1cm4ge1xuICAgIHRpbGVzOiBsaXN0LFxuICAgIGJ5SWQ6IHRpbGVCeUlkLFxuICAgIGJ5Q29kZSxcbiAgICBwYWNrYWdlUnVsZXMsXG4gICAgcGFnZXM6IHBhZ2VSdWxlKHJ1bGVzKSxcbiAgICB2YXJpYW50UGVyY2VudDogcnVsZShydWxlcywgXCJhaS12YXJpYW50LXBlcmNlbnRcIiksXG4gICAgYWlEaXNjb3VudEJhbmRzOiBkaXNjb3VudFJ1bGVzKHJ1bGVzKSxcbiAgICBtYW5hZ2VtZW50UGVyY2VudDogcnVsZShydWxlcywgXCJwbS1wZXJjZW50XCIpLFxuICAgIGNsaWVudERlc2lnblBlcmNlbnQ6IHJ1bGUocnVsZXMsIFwicG0tbm9uZS1kZXNpZ24tcGVyY2VudFwiKSxcbiAgICBjb2RlczogbWVyZ2VkXG4gIH07XG59XG5mdW5jdGlvbiBidWlsZENhdGFsb2dGcm9tKGhvdXJzVGV4dCwgZnJvbSkge1xuICByZXR1cm4gYnVpbGRDYXRhbG9nKHJvd3NGcm9tKHBhcnNlSG91cnMoaG91cnNUZXh0KSwgZnJvbSksIHJ1bGVzRnJvbShmcm9tKSwgZnJvbS5saW5rQ29kZXMpO1xufVxudmFyIGFjdGl2ZSA9IGJ1aWxkQ2F0YWxvZ0Zyb20obGl2ZUhvdXJzVGV4dCwgY29uZmlnKTtcbnZhciB0aWxlcyA9IGFjdGl2ZS50aWxlcztcbnZhciBwYWNrYWdlUnVsZXMgPSBhY3RpdmUucGFja2FnZVJ1bGVzO1xudmFyIHN0YXJ0ZXJQYWdlQ2FwID0gKGFjdGl2ZS5wYWdlcy5zdGVwc1swXT8uYXQgPz8gMSkgLSAxO1xudmFyIGRlZmF1bHRXZWJzaXRlUGFnZXMgPSBhY3RpdmUucGFnZXMuaW5pdGlhbDtcbmZ1bmN0aW9uIGdldFRpbGUoaWQpIHtcbiAgY29uc3QgZm91bmQgPSBhY3RpdmUuYnlJZC5nZXQoaWQpO1xuICBpZiAoIWZvdW5kKVxuICAgIHRocm93IG5ldyBFcnJvcihgVW5rbm93biB0aWxlOiAke2lkfWApO1xuICByZXR1cm4gZm91bmQ7XG59XG5mdW5jdGlvbiBoYXNUaWxlKGlkKSB7XG4gIHJldHVybiBhY3RpdmUuYnlJZC5oYXMoaWQpO1xufVxuZnVuY3Rpb24gc2hlbGZUaWxlcygpIHtcbiAgcmV0dXJuIHRpbGVzLmZpbHRlcigoaXRlbSkgPT4gaXRlbS5pZCA9PT0gY2F0YWxvZ3VlSWQgPyBjYXRhbG9ndWVTb3VyY2VzKCkubGVuZ3RoID4gMCA6ICFpdGVtLmhpZGRlbiAmJiAhaXRlbS5kZXNpZ25PZiAmJiAoaXRlbS5wbGFjZSA9PT0gXCJzaGVsZlwiIHx8IGNhcmRQbGFjZXNbaXRlbS5pZF0gIT09IHVuZGVmaW5lZCkpO1xufVxuZnVuY3Rpb24gaXNSZWFkeShpdGVtKSB7XG4gIHJldHVybiBpdGVtLmlkID09PSBjYXRhbG9ndWVJZCA/IGNhdGFsb2d1ZVNvdXJjZXMoKS5zb21lKChzb3VyY2UpID0+ICFzb3VyY2UuZGlzYWJsZWQpIDogIWl0ZW0uZGlzYWJsZWQgJiYgIWl0ZW0uaGlkZGVuO1xufVxuZnVuY3Rpb24gc291cmNlVGlsZXMoKSB7XG4gIHJldHVybiB0aWxlcy5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0uc291cmNlICE9PSB1bmRlZmluZWQpLnNvcnQoKGEsIGIpID0+IE51bWJlcihiLmlkID09PSBjYXRhbG9ndWVJZCkgLSBOdW1iZXIoYS5pZCA9PT0gY2F0YWxvZ3VlSWQpKTtcbn1cbmZ1bmN0aW9uIHNoZWxmU291cmNlKCkge1xuICByZXR1cm4gc291cmNlVGlsZXMoKS5maW5kKChpdGVtKSA9PiAhaXRlbS5kaXNhYmxlZCAmJiAhaXRlbS5oaWRkZW4pO1xufVxuZnVuY3Rpb24gY2F0YWxvZ3VlU291cmNlcygpIHtcbiAgcmV0dXJuIHNvdXJjZVRpbGVzKCkuZmlsdGVyKChpdGVtKSA9PiAhaXRlbS5oaWRkZW4pO1xufVxuZnVuY3Rpb24gdGlsZUJ5Q29kZShjb2RlKSB7XG4gIHJldHVybiBhY3RpdmUuYnlDb2RlLmdldChjb2RlKTtcbn1cbmZ1bmN0aW9uIHRpbGVzSW5Hcm91cChncm91cCkge1xuICByZXR1cm4gdGlsZXMuZmlsdGVyKChpdGVtKSA9PiBpdGVtLmdyb3VwID09PSBncm91cCk7XG59XG5mdW5jdGlvbiBwYWdlTGltaXRzKCkge1xuICByZXR1cm4gYWN0aXZlLnBhZ2VzO1xufVxuZnVuY3Rpb24gcGFnZUVkaXRpb24oY291bnQpIHtcbiAgbGV0IGZvdW5kID0gbnVsbDtcbiAgZm9yIChjb25zdCBzdGVwIG9mIGFjdGl2ZS5wYWdlcy5zdGVwcykge1xuICAgIGlmIChjb3VudCA8IHN0ZXAuYXQpXG4gICAgICBjb250aW51ZTtcbiAgICBmb3VuZCA9IHtcbiAgICAgIGVkaXRpb246IHN0ZXAuZWRpdGlvbixcbiAgICAgIHJlYXNvbjogYCR7c3RlcC5hdCAtIDF9KyB3ZWJzaXRlIHBhZ2VzIG5lZWQgQ29udGVudCBIdWIgJHtlZGl0aW9uTGFiZWxbc3RlcC5lZGl0aW9uXX1gXG4gICAgfTtcbiAgfVxuICByZXR1cm4gZm91bmQ7XG59XG5mdW5jdGlvbiBtb2RlQXQoaXRlbSwgcXR5KSB7XG4gIGlmICghaXRlbS5tb2RlcyB8fCBpdGVtLm1vZGVzLmxlbmd0aCA9PT0gMClcbiAgICByZXR1cm47XG4gIHJldHVybiBpdGVtLm1vZGVzW01hdGgubWluKGl0ZW0ubW9kZXMubGVuZ3RoLCBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHF0eSkpKSAtIDFdO1xufVxuZnVuY3Rpb24gdGlsZU1vZGUoaXRlbSwgcXR5KSB7XG4gIHJldHVybiBtb2RlQXQoaXRlbSwgcXR5KTtcbn1cbmZ1bmN0aW9uIHRpbGVIb3VycyhpdGVtLCBxdHksIGNob2ljZSkge1xuICBpZiAoaXRlbS5kaXNhYmxlZCB8fCBpdGVtLmhpZGRlbilcbiAgICByZXR1cm4gMDtcbiAgY29uc3Qga2luZCA9IGJ1aWxkS2luZChjaG9pY2UpO1xuICBpZiAoaXRlbS5tb2RlcyAmJiBpdGVtLm1vZGVzLmxlbmd0aCA+IDApXG4gICAgcmV0dXJuIG1vZGVBdChpdGVtLCBxdHkpPy5idWlsZFtraW5kXSA/PyAwO1xuICBjb25zdCByYXRlID0gaXRlbS5idWlsZFtraW5kXTtcbiAgaWYgKCFpdGVtLnVuaXQpXG4gICAgcmV0dXJuIHJhdGU7XG4gIGNvbnN0IHVuaXRzID0gTWF0aC5tYXgoMCwgcXR5IC0gaXRlbS5pbmNsdWRlZEluQmFzZSk7XG4gIGlmICh1bml0cyA+IDAgJiYgaXRlbS5maXJzdFVuaXRIb3VycyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgcmV0dXJuIGl0ZW0uZmlyc3RVbml0SG91cnMgKyByYXRlICogKHVuaXRzIC0gMSk7XG4gIH1cbiAgcmV0dXJuIHJhdGUgKiB1bml0cztcbn1cbmZ1bmN0aW9uIG1vZGVMYWJlbChpdGVtLCBxdHkpIHtcbiAgcmV0dXJuIG1vZGVBdChpdGVtLCBxdHkpPy5sYWJlbDtcbn1cbmZ1bmN0aW9uIG1hbmFnZW1lbnRQZXJjZW50KCkge1xuICByZXR1cm4gYWN0aXZlLm1hbmFnZW1lbnRQZXJjZW50O1xufVxuZnVuY3Rpb24gY2xpZW50RGVzaWduUGVyY2VudCgpIHtcbiAgcmV0dXJuIGFjdGl2ZS5jbGllbnREZXNpZ25QZXJjZW50O1xufVxuZnVuY3Rpb24gYWlEaXNjb3VudEJhbmRzKCkge1xuICByZXR1cm4gYWN0aXZlLmFpRGlzY291bnRCYW5kcztcbn1cbmZ1bmN0aW9uIGFpVmFyaWFudEhvdXJzKGJhc2VIb3Vycykge1xuICByZXR1cm4gTWF0aC5jZWlsKGJhc2VIb3VycyAqIGFjdGl2ZS52YXJpYW50UGVyY2VudCAvIDEwMCk7XG59XG5mdW5jdGlvbiBkZXNpZ25QYXJ0cyhraW5kLCBhbW91bnRPZikge1xuICBjb25zdCBwYXJ0cyA9IFtdO1xuICBmb3IgKGNvbnN0IGdyb3VwIG9mIGdyb3Vwcykge1xuICAgIGZvciAoY29uc3QgaXRlbSBvZiB0aWxlc0luR3JvdXAoZ3JvdXAuaWQpKSB7XG4gICAgICBpZiAoaXRlbS5oaWRkZW4gfHwgaXRlbS5kaXNhYmxlZClcbiAgICAgICAgY29udGludWU7XG4gICAgICBjb25zdCBhbW91bnQgPSBhbW91bnRPZihpdGVtKTtcbiAgICAgIGlmICghYW1vdW50KVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIGNvbnN0IGlkID0gYCR7a2luZH0tJHtpdGVtLmlkfWA7XG4gICAgICBjb25zdCBsYWJlbCA9IGl0ZW0ubGFiZWw7XG4gICAgICBsZXQgcGFydDtcbiAgICAgIGNvbnN0IHRpbWVzID0gYW1vdW50LnRpbWVzID8/IDE7XG4gICAgICBjb25zdCBjb3VudGVkID0gdGltZXMgPiAxICYmIGFtb3VudC51bml0ID8geyB1bml0OiBhbW91bnQudW5pdCB9IDoge307XG4gICAgICBpZiAoaXRlbS5tb2RlcyAmJiBpdGVtLm1vZGVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgbW9kZSA9IG1vZGVBdChpdGVtLCBhbW91bnQucXR5KTtcbiAgICAgICAgY29uc3QgcmF0ZSA9IG1vZGU/LmRlc2lnbltraW5kXSA/PyAwO1xuICAgICAgICBwYXJ0ID0ge1xuICAgICAgICAgIGlkLFxuICAgICAgICAgIGl0ZW06IGl0ZW0uaWQsXG4gICAgICAgICAgbGFiZWwsXG4gICAgICAgICAgcXR5OiB0aW1lcyxcbiAgICAgICAgICAuLi5jb3VudGVkLFxuICAgICAgICAgIC4uLm1vZGUgPyB7IG1vZGU6IG1vZGUubGFiZWwgfSA6IHt9LFxuICAgICAgICAgIGhvdXJzOiByYXRlICogdGltZXNcbiAgICAgICAgfTtcbiAgICAgIH0gZWxzZSBpZiAoaXRlbS5zdGVwcGVkKSB7XG4gICAgICAgIHBhcnQgPSB7XG4gICAgICAgICAgaWQsXG4gICAgICAgICAgaXRlbTogaXRlbS5pZCxcbiAgICAgICAgICBsYWJlbCxcbiAgICAgICAgICBxdHk6IGFtb3VudC5xdHksXG4gICAgICAgICAgLi4uaXRlbS51bml0ID8geyB1bml0OiBpdGVtLnVuaXQgfSA6IHt9LFxuICAgICAgICAgIGhvdXJzOiBpdGVtLmRlc2lnbltraW5kXSAqIGFtb3VudC5xdHlcbiAgICAgICAgfTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHBhcnQgPSB7XG4gICAgICAgICAgaWQsXG4gICAgICAgICAgaXRlbTogaXRlbS5pZCxcbiAgICAgICAgICBsYWJlbCxcbiAgICAgICAgICBxdHk6IHRpbWVzLFxuICAgICAgICAgIC4uLmNvdW50ZWQsXG4gICAgICAgICAgaG91cnM6IGl0ZW0uZGVzaWduW2tpbmRdICogdGltZXNcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICAgIGlmIChwYXJ0LmhvdXJzID4gMClcbiAgICAgICAgcGFydHMucHVzaChwYXJ0KTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHBhcnRzO1xufVxuXG4vLyBzcmMvbGluay50c1xudmFyIGFscGhhYmV0ID0gXCJBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWmFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6MDEyMzQ1Njc4OS1fXCI7XG52YXIgY2hlY2tCaXRzID0gNjtcbmZ1bmN0aW9uIHB1c2hHYW1tYShiaXRzLCB2YWx1ZSkge1xuICBjb25zdCBiaW5hcnkgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHZhbHVlKSkudG9TdHJpbmcoMik7XG4gIGZvciAobGV0IGluZGV4ID0gMTtpbmRleCA8IGJpbmFyeS5sZW5ndGg7IGluZGV4ICs9IDEpXG4gICAgYml0cy5wdXNoKDApO1xuICBmb3IgKGNvbnN0IGRpZ2l0IG9mIGJpbmFyeSlcbiAgICBiaXRzLnB1c2goZGlnaXQgPT09IFwiMVwiID8gMSA6IDApO1xufVxuZnVuY3Rpb24gY2hlY2soYml0cykge1xuICBsZXQgY3JjID0gMDtcbiAgZm9yIChjb25zdCBiaXQgb2YgYml0cykge1xuICAgIGNvbnN0IHRvcCA9IGNyYyA+PiA1ICYgMSBeIGJpdDtcbiAgICBjcmMgPSBjcmMgPDwgMSAmIDYzO1xuICAgIGlmICh0b3ApXG4gICAgICBjcmMgXj0gMztcbiAgfVxuICByZXR1cm4gY3JjO1xufVxuZnVuY3Rpb24gcGFja0xpbmsoaW5wdXQpIHtcbiAgY29uc3QgYml0cyA9IFtpbnB1dC5vdmVyID8gMSA6IDAsIGlucHV0LmRlc2lnbiA+PiAxICYgMSwgaW5wdXQuZGVzaWduICYgMV07XG4gIGZvciAoY29uc3QgdmFsdWUgb2YgaW5wdXQuZml4ZWQpXG4gICAgcHVzaEdhbW1hKGJpdHMsIHZhbHVlKTtcbiAgY29uc3QgZW50cmllcyA9IFsuLi5pbnB1dC5lbnRyaWVzXS5maWx0ZXIoKFtjb2RlXSkgPT4gTnVtYmVyLmlzSW50ZWdlcihjb2RlKSAmJiBjb2RlID49IDEpLnNvcnQoKGEsIGIpID0+IGFbMF0gLSBiWzBdKTtcbiAgY29uc3QgY292ZXJlZCA9IFswXTtcbiAgY29uc3QgaGlnaGVzdCA9IGVudHJpZXMuYXQoLTEpPy5bMF0gPz8gMDtcbiAgcHVzaEdhbW1hKGNvdmVyZWQsIGhpZ2hlc3QgKyAxKTtcbiAgY29uc3QgaW5TZXQgPSBuZXcgU2V0KGVudHJpZXMubWFwKChbY29kZV0pID0+IGNvZGUpKTtcbiAgZm9yIChsZXQgY29kZSA9IDE7Y29kZSA8PSBoaWdoZXN0OyBjb2RlICs9IDEpXG4gICAgY292ZXJlZC5wdXNoKGluU2V0Lmhhcyhjb2RlKSA/IDEgOiAwKTtcbiAgY29uc3Qgc3RlcHMgPSBbMV07XG4gIHB1c2hHYW1tYShzdGVwcywgZW50cmllcy5sZW5ndGggKyAxKTtcbiAgbGV0IGxhc3QgPSAwO1xuICBmb3IgKGNvbnN0IFtjb2RlXSBvZiBlbnRyaWVzKSB7XG4gICAgcHVzaEdhbW1hKHN0ZXBzLCBjb2RlIC0gbGFzdCk7XG4gICAgbGFzdCA9IGNvZGU7XG4gIH1cbiAgYml0cy5wdXNoKC4uLnN0ZXBzLmxlbmd0aCA8IGNvdmVyZWQubGVuZ3RoID8gc3RlcHMgOiBjb3ZlcmVkKTtcbiAgZm9yIChjb25zdCBbLCB2YWx1ZV0gb2YgZW50cmllcylcbiAgICBwdXNoR2FtbWEoYml0cywgdmFsdWUpO1xuICB3aGlsZSAoKGJpdHMubGVuZ3RoICsgY2hlY2tCaXRzKSAlIDYgIT09IDApXG4gICAgYml0cy5wdXNoKDApO1xuICBjb25zdCBjcmMgPSBjaGVjayhiaXRzKTtcbiAgY29uc3QgYWxsID0gW1xuICAgIC4uLkFycmF5LmZyb20oeyBsZW5ndGg6IGNoZWNrQml0cyB9LCAoXywgaW5kZXgpID0+IGNyYyA+PiA1IC0gaW5kZXggJiAxKSxcbiAgICAuLi5iaXRzXG4gIF07XG4gIGxldCBvdXQgPSBcIlwiO1xuICBmb3IgKGxldCBpbmRleCA9IDA7aW5kZXggPCBhbGwubGVuZ3RoOyBpbmRleCArPSA2KSB7XG4gICAgbGV0IHZhbHVlID0gMDtcbiAgICBmb3IgKGxldCBiaXQgPSAwO2JpdCA8IDY7IGJpdCArPSAxKVxuICAgICAgdmFsdWUgPSB2YWx1ZSA8PCAxIHwgKGFsbFtpbmRleCArIGJpdF0gPz8gMCk7XG4gICAgb3V0ICs9IGFscGhhYmV0W3ZhbHVlXTtcbiAgfVxuICByZXR1cm4gb3V0O1xufVxuZnVuY3Rpb24gdW5wYWNrTGluayh0ZXh0LCBmaXhlZENvdW50KSB7XG4gIGNvbnN0IGFsbCA9IFtdO1xuICBmb3IgKGNvbnN0IGNoYXIgb2YgdGV4dCkge1xuICAgIGNvbnN0IHZhbHVlID0gYWxwaGFiZXQuaW5kZXhPZihjaGFyKTtcbiAgICBpZiAodmFsdWUgPT09IC0xKVxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgZm9yIChsZXQgYml0ID0gNTtiaXQgPj0gMDsgYml0IC09IDEpXG4gICAgICBhbGwucHVzaCh2YWx1ZSA+PiBiaXQgJiAxKTtcbiAgfVxuICBpZiAoYWxsLmxlbmd0aCA8IDEyKVxuICAgIHJldHVybiBudWxsO1xuICBsZXQgY3JjID0gMDtcbiAgZm9yIChsZXQgaW5kZXggPSAwO2luZGV4IDwgY2hlY2tCaXRzOyBpbmRleCArPSAxKVxuICAgIGNyYyA9IGNyYyA8PCAxIHwgKGFsbFtpbmRleF0gPz8gMCk7XG4gIGNvbnN0IGJpdHMgPSBhbGwuc2xpY2UoY2hlY2tCaXRzKTtcbiAgaWYgKGNoZWNrKGJpdHMpICE9PSBjcmMpXG4gICAgcmV0dXJuIG51bGw7XG4gIGxldCBhdCA9IDA7XG4gIGNvbnN0IHJlYWQgPSAoKSA9PiBhdCA8IGJpdHMubGVuZ3RoID8gYml0c1thdCsrXSA6IG51bGw7XG4gIGNvbnN0IHJlYWRHYW1tYSA9ICgpID0+IHtcbiAgICBsZXQgemVyb3MgPSAwO1xuICAgIGZvciAoOzsgKSB7XG4gICAgICBjb25zdCBiaXQgPSByZWFkKCk7XG4gICAgICBpZiAoYml0ID09PSBudWxsIHx8IHplcm9zID4gNDApXG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgaWYgKGJpdCA9PT0gMSlcbiAgICAgICAgYnJlYWs7XG4gICAgICB6ZXJvcyArPSAxO1xuICAgIH1cbiAgICBsZXQgdmFsdWUgPSAxO1xuICAgIGZvciAobGV0IGluZGV4ID0gMDtpbmRleCA8IHplcm9zOyBpbmRleCArPSAxKSB7XG4gICAgICBjb25zdCBiaXQgPSByZWFkKCk7XG4gICAgICBpZiAoYml0ID09PSBudWxsKVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIHZhbHVlID0gdmFsdWUgKiAyICsgYml0O1xuICAgIH1cbiAgICByZXR1cm4gdmFsdWU7XG4gIH07XG4gIGNvbnN0IG92ZXIgPSByZWFkKCk7XG4gIGNvbnN0IGhpZ2ggPSByZWFkKCk7XG4gIGNvbnN0IGxvdyA9IHJlYWQoKTtcbiAgaWYgKG92ZXIgPT09IG51bGwgfHwgaGlnaCA9PT0gbnVsbCB8fCBsb3cgPT09IG51bGwpXG4gICAgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGRlc2lnbiA9IGhpZ2ggPDwgMSB8IGxvdztcbiAgY29uc3QgY291bnQgPSBmaXhlZENvdW50KGRlc2lnbik7XG4gIGlmIChjb3VudCA8IDApXG4gICAgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGZpeGVkID0gW107XG4gIGZvciAobGV0IGluZGV4ID0gMDtpbmRleCA8IGNvdW50OyBpbmRleCArPSAxKSB7XG4gICAgY29uc3QgdmFsdWUgPSByZWFkR2FtbWEoKTtcbiAgICBpZiAodmFsdWUgPT09IG51bGwpXG4gICAgICByZXR1cm4gbnVsbDtcbiAgICBmaXhlZC5wdXNoKHZhbHVlKTtcbiAgfVxuICBjb25zdCBsYXlvdXQgPSByZWFkKCk7XG4gIGlmIChsYXlvdXQgPT09IG51bGwpXG4gICAgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGNvZGVzID0gW107XG4gIGlmIChsYXlvdXQgPT09IDApIHtcbiAgICBjb25zdCBoaWdoZXN0ID0gcmVhZEdhbW1hKCk7XG4gICAgaWYgKGhpZ2hlc3QgPT09IG51bGwpXG4gICAgICByZXR1cm4gbnVsbDtcbiAgICBmb3IgKGxldCBjb2RlID0gMTtjb2RlIDwgaGlnaGVzdDsgY29kZSArPSAxKSB7XG4gICAgICBjb25zdCBiaXQgPSByZWFkKCk7XG4gICAgICBpZiAoYml0ID09PSBudWxsKVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIGlmIChiaXQgPT09IDEpXG4gICAgICAgIGNvZGVzLnB1c2goY29kZSk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGNvbnN0IGl0ZW1zID0gcmVhZEdhbW1hKCk7XG4gICAgaWYgKGl0ZW1zID09PSBudWxsIHx8IGl0ZW1zIC0gMSA+IGJpdHMubGVuZ3RoKVxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgbGV0IGxhc3QgPSAwO1xuICAgIGZvciAobGV0IGluZGV4ID0gMDtpbmRleCA8IGl0ZW1zIC0gMTsgaW5kZXggKz0gMSkge1xuICAgICAgY29uc3Qgc3RlcCA9IHJlYWRHYW1tYSgpO1xuICAgICAgaWYgKHN0ZXAgPT09IG51bGwpXG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgbGFzdCArPSBzdGVwO1xuICAgICAgY29kZXMucHVzaChsYXN0KTtcbiAgICB9XG4gIH1cbiAgY29uc3QgZW50cmllcyA9IFtdO1xuICBmb3IgKGNvbnN0IGNvZGUgb2YgY29kZXMpIHtcbiAgICBjb25zdCB2YWx1ZSA9IHJlYWRHYW1tYSgpO1xuICAgIGlmICh2YWx1ZSA9PT0gbnVsbClcbiAgICAgIHJldHVybiBudWxsO1xuICAgIGVudHJpZXMucHVzaChbY29kZSwgdmFsdWVdKTtcbiAgfVxuICBpZiAoYml0cy5sZW5ndGggLSBhdCA+PSA2IHx8IGJpdHMuc2xpY2UoYXQpLnNvbWUoKGJpdCkgPT4gYml0ID09PSAxKSlcbiAgICByZXR1cm4gbnVsbDtcbiAgcmV0dXJuIHsgb3Zlcjogb3ZlciA9PT0gMSwgZGVzaWduLCBmaXhlZCwgZW50cmllcyB9O1xufVxuZnVuY3Rpb24gY29kZUluKHRleHQpIHtcbiAgY29uc3QgdHJpbW1lZCA9IHRleHQudHJpbSgpO1xuICBjb25zdCBoYXNoID0gdHJpbW1lZC5sYXN0SW5kZXhPZihcIiNcIik7XG4gIHJldHVybiBoYXNoID09PSAtMSA/IHRyaW1tZWQgOiB0cmltbWVkLnNsaWNlKGhhc2ggKyAxKTtcbn1cblxuLy8gc3JjL3F1b3RlLnRzXG5mdW5jdGlvbiBkaXNjb3VudFNoYXJlKGhvdXJzLCBiYW5kcyA9IGFpRGlzY291bnRCYW5kcygpKSB7XG4gIGxldCBzaGFyZSA9IDA7XG4gIGJhbmRzLmZvckVhY2goKGJhbmQsIGluZGV4KSA9PiB7XG4gICAgY29uc3QgZW5kID0gYmFuZHNbaW5kZXggKyAxXT8uZnJvbSA/PyBOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFk7XG4gICAgc2hhcmUgKz0gTWF0aC5tYXgoMCwgTWF0aC5taW4oaG91cnMsIGVuZCkgLSBiYW5kLmZyb20pICogYmFuZC5wZXJjZW50O1xuICB9KTtcbiAgcmV0dXJuIHNoYXJlO1xufVxuZnVuY3Rpb24gYWlEaXNjb3VudChob3VycywgYmFuZHMgPSBhaURpc2NvdW50QmFuZHMoKSkge1xuICBjb25zdCBzaGFyZSA9IGRpc2NvdW50U2hhcmUoaG91cnMsIGJhbmRzKTtcbiAgY29uc3Qgb2ZmID0gTWF0aC5mbG9vcihzaGFyZSAvIDEwMCk7XG4gIHJldHVybiBvZmYgPiAwID8geyBwZXJjZW50OiBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNoYXJlIC8gaG91cnMpKSwgaG91cnM6IG9mZiB9IDogbnVsbDtcbn1cbmZ1bmN0aW9uIGRpc2NvdW50T2Yoc2VsZWN0aW9uLCBob3Vycykge1xuICByZXR1cm4gY2hvaWNlT2Yoc2VsZWN0aW9uKSA9PT0gXCJhaVwiID8gYWlEaXNjb3VudChob3VycykgOiBudWxsO1xufVxuZnVuY3Rpb24gbWFuYWdlbWVudEhvdXJzKGJhc2UsIHBlcmNlbnQpIHtcbiAgcmV0dXJuIE1hdGguY2VpbChiYXNlICogcGVyY2VudCAvIDEwMCk7XG59XG5mdW5jdGlvbiBjbGllbnREZXNpZ25Ib3VycyhjdXN0b21EZXNpZ24sIHNoYXJlKSB7XG4gIHJldHVybiBNYXRoLmNlaWwoY3VzdG9tRGVzaWduICogc2hhcmUgLyAxMDApO1xufVxuZnVuY3Rpb24gcm91bmRIb3Vycyh2YWx1ZSkge1xuICByZXR1cm4gTWF0aC5yb3VuZCh2YWx1ZSAqIDEwMCkgLyAxMDA7XG59XG5mdW5jdGlvbiBmb3JtYXRIb3Vycyhob3Vycykge1xuICByZXR1cm4gcm91bmRIb3Vycyhob3VycykudG9GaXhlZCgyKS5yZXBsYWNlKC9cXC4/MCskLywgXCJcIik7XG59XG5mdW5jdGlvbiBjbGFtcFF1YW50aXR5KHF0eSwgbWluLCBtYXgpIHtcbiAgY29uc3Qgcm91bmRlZCA9IE1hdGgucm91bmQocXR5KTtcbiAgaWYgKCFOdW1iZXIuaXNGaW5pdGUocm91bmRlZCkpXG4gICAgcmV0dXJuIG1pbjtcbiAgcmV0dXJuIE1hdGgubWluKG1heCwgTWF0aC5tYXgobWluLCByb3VuZGVkKSk7XG59XG52YXIgZmVlZGJhY2tJZHMgPSBkZXNpZ25DaG9pY2VzLmZsYXRNYXAoKGNob2ljZSkgPT4gY2hvaWNlLmZlZWRiYWNrSWQgPyBbY2hvaWNlLmZlZWRiYWNrSWRdIDogW10pO1xudmFyIGRlc2lnbklkcyA9IChjaG9pY2UpID0+IFtcbiAgY2hvaWNlLmlkLFxuICAuLi5jaG9pY2UuZmVlZGJhY2tJZCA/IFtjaG9pY2UuZmVlZGJhY2tJZF0gOiBbXVxuXTtcbmZ1bmN0aW9uIGFtb3VudE9mKHNlbGVjdGlvbikge1xuICByZXR1cm4gKGl0ZW0pID0+IHtcbiAgICBjb25zdCBxdHkgPSBzZWxlY3Rpb24udGlsZXNbaXRlbS5pZF07XG4gICAgaWYgKHF0eSA9PT0gdW5kZWZpbmVkKVxuICAgICAgcmV0dXJuO1xuICAgIHJldHVybiB7IHF0eSwgdGltZXM6IHRpbWVzT2Yoc2VsZWN0aW9uLCBpdGVtKSwgdW5pdDogY291bnRVbml0KGl0ZW0pIH07XG4gIH07XG59XG5mdW5jdGlvbiB0aW1lc09mKHNlbGVjdGlvbiwgaXRlbSkge1xuICByZXR1cm4gaXRlbS5jb3VudGVkQnkgPyBzZWxlY3Rpb24udGlsZXNbaXRlbS5jb3VudGVkQnldID8/IDEgOiAxO1xufVxuZnVuY3Rpb24gY291bnRVbml0KGl0ZW0pIHtcbiAgcmV0dXJuIGl0ZW0uY291bnRlZEJ5ID8gZ2V0VGlsZShpdGVtLmNvdW50ZWRCeSkudW5pdCA6IHVuZGVmaW5lZDtcbn1cbmZ1bmN0aW9uIGRlc2lnbk9mKHNlbGVjdGlvbikge1xuICByZXR1cm4gZGVzaWduQ2hvaWNlcy5maW5kKChjaG9pY2UpID0+IHNlbGVjdGlvbi50aWxlc1tjaG9pY2UuaWRdICE9PSB1bmRlZmluZWQpID8/IHN0YXJ0aW5nRGVzaWduO1xufVxuZnVuY3Rpb24gY2hvaWNlT2Yoc2VsZWN0aW9uKSB7XG4gIHJldHVybiBkZXNpZ25PZihzZWxlY3Rpb24pLmtpbmQ7XG59XG5mdW5jdGlvbiBob3Vyc0ZvcihpdGVtLCBxdHksIHNlbGVjdGlvbikge1xuICBpZiAoaXRlbS5ncm91cCA9PT0gXCJkZXNpZ25cIilcbiAgICByZXR1cm4gMDtcbiAgcmV0dXJuIHRpbGVIb3VycyhpdGVtLCBxdHksIGNob2ljZU9mKHNlbGVjdGlvbikpO1xufVxuZnVuY3Rpb24gc291cmNlSW4oY2hvc2VuKSB7XG4gIHJldHVybiBzb3VyY2VUaWxlcygpLmZpbmQoKGl0ZW0pID0+IGNob3NlbltpdGVtLmlkXSAhPT0gdW5kZWZpbmVkKT8uaWQ7XG59XG5mdW5jdGlvbiBpc0luKGNob3NlbiwgaWQpIHtcbiAgcmV0dXJuIGlkID09PSBjYXRhbG9ndWVJZCA/IHNvdXJjZUluKGNob3NlbikgIT09IHVuZGVmaW5lZCA6IGNob3NlbltpZF0gIT09IHVuZGVmaW5lZDtcbn1cbmZ1bmN0aW9uIGlzTW9kdWxlQmFzZWQoY2hvc2VuKSB7XG4gIGNvbnN0IHNvdXJjZSA9IHNvdXJjZUluKGNob3Nlbik7XG4gIHJldHVybiBzb3VyY2UgIT09IHVuZGVmaW5lZCAmJiBtb2RlTGFiZWwoZ2V0VGlsZShzb3VyY2UpLCBjaG9zZW5bc291cmNlXSA/PyAwKSA9PT0gbW9kdWxlQmFzZWRPcHRpb247XG59XG5mdW5jdGlvbiBjdXN0b21MZXZlbChzb3VyY2UpIHtcbiAgcmV0dXJuIChnZXRUaWxlKHNvdXJjZSkubW9kZXMgPz8gW10pLmZpbmRJbmRleCgobW9kZSkgPT4gbW9kZS5jdXN0b21Ib3VycykgKyAxO1xufVxudmFyIG9wdGlvbk5hbWUgPSAobW9kZSkgPT4gbW9kZSA/IG1vZGUuZ3JvdXAgPyBgJHttb2RlLmdyb3VwfTogJHttb2RlLmxhYmVsfWAgOiBtb2RlLmxhYmVsIDogXCJcIjtcbnZhciBjYXRhbG9ndWVQYXJ0cyA9IFtcImNhdGFsb2d1ZS1jdXN0b21cIiwgXCJmYXZvcml0ZS1wcm9kdWN0c1wiLCBcInJlbGF0ZWQtcHJvZHVjdHNcIl07XG5mdW5jdGlvbiBpc1NzbyhjaG9zZW4pIHtcbiAgY29uc3QgbGV2ZWwgPSBjaG9zZW4ubWVtYmVyc2hpcDtcbiAgcmV0dXJuIGxldmVsICE9PSB1bmRlZmluZWQgJiYgaGFzVGlsZShcIm1lbWJlcnNoaXBcIikgPyBtb2RlTGFiZWwoZ2V0VGlsZShcIm1lbWJlcnNoaXBcIiksIGxldmVsKSA9PT0gc3NvT3B0aW9uIDogZmFsc2U7XG59XG5mdW5jdGlvbiBpc0Jsb2NrZWQoY2hvc2VuLCBpZCkge1xuICBpZiAoaWQgPT09IFwicmVsYXRlZC1wcm9kdWN0c1wiKVxuICAgIHJldHVybiBpc01vZHVsZUJhc2VkKGNob3Nlbik7XG4gIGlmIChpZCA9PT0gXCJtZW1iZXJzaGlwLXNvY2lhbFwiKVxuICAgIHJldHVybiBpc1NzbyhjaG9zZW4pO1xuICByZXR1cm4gZmFsc2U7XG59XG5mdW5jdGlvbiBub3JtYWxpemUoc2VsZWN0aW9uKSB7XG4gIGNvbnN0IG5leHQgPSB7fTtcbiAgZm9yIChjb25zdCBbaWQsIHF0eV0gb2YgT2JqZWN0LmVudHJpZXMoc2VsZWN0aW9uLnRpbGVzKSkge1xuICAgIGlmICghTnVtYmVyLmlzRmluaXRlKHF0eSkpXG4gICAgICBjb250aW51ZTtcbiAgICBsZXQgcGllY2U7XG4gICAgdHJ5IHtcbiAgICAgIHBpZWNlID0gZ2V0VGlsZShpZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgaWYgKHBpZWNlLmRpc2FibGVkIHx8IHBpZWNlLmhpZGRlbilcbiAgICAgIGNvbnRpbnVlO1xuICAgIGxldCBsZXZlbCA9IGNsYW1wUXVhbnRpdHkocXR5LCBwaWVjZS5taW4sIHBpZWNlLm1heCk7XG4gICAgaWYgKHBpZWNlLm1vZGVzPy5bbGV2ZWwgLSAxXT8uZGlzYWJsZWQpXG4gICAgICBsZXZlbCA9IHBpZWNlLmluaXRpYWw7XG4gICAgbmV4dFtpZF0gPSBsZXZlbDtcbiAgfVxuICBmb3IgKGNvbnN0IFtvd25lciwgcGFydHNdIG9mIE9iamVjdC5lbnRyaWVzKHBhcnRzT2YpKSB7XG4gICAgaWYgKG93bmVyID09PSBjYXRhbG9ndWVJZClcbiAgICAgIGNvbnRpbnVlO1xuICAgIGlmIChuZXh0W293bmVyXSA9PT0gdW5kZWZpbmVkKVxuICAgICAgZm9yIChjb25zdCBpZCBvZiBwYXJ0cylcbiAgICAgICAgZGVsZXRlIG5leHRbaWRdO1xuICAgIGVsc2Uge1xuICAgICAgZm9yIChjb25zdCBpZCBvZiByZXF1aXJlZFBhcnRzT2Yob3duZXIpKVxuICAgICAgICBuZXh0W2lkXSA/Pz0gZ2V0VGlsZShpZCkuaW5pdGlhbDtcbiAgICAgIGZvciAoY29uc3QgaWQgb2YgcGFydHMpXG4gICAgICAgIGlmIChpc0Jsb2NrZWQobmV4dCwgaWQpKVxuICAgICAgICAgIGRlbGV0ZSBuZXh0W2lkXTtcbiAgICB9XG4gIH1cbiAgZm9yIChjb25zdCBpdGVtIG9mIHRpbGVzKSB7XG4gICAgaWYgKCFpdGVtLmNvdW50cyB8fCBuZXh0W2l0ZW0uaWRdID09PSB1bmRlZmluZWQpXG4gICAgICBjb250aW51ZTtcbiAgICBjb25zdCBvd25lciA9IG93bmVyT2YoaXRlbS5jb3VudHMpO1xuICAgIGNvbnN0IG1vc3QgPSBvd25lciA/IG5leHRbb3duZXJdID8/IDAgOiAwO1xuICAgIGNvbnN0IHF0eSA9IE1hdGgubWluKG1vc3QsIG5leHRbaXRlbS5pZF0gPz8gMSk7XG4gICAgaWYgKG5leHRbaXRlbS5jb3VudHNdID09PSB1bmRlZmluZWQgfHwgcXR5IDw9IDEpXG4gICAgICBkZWxldGUgbmV4dFtpdGVtLmlkXTtcbiAgICBlbHNlXG4gICAgICBuZXh0W2l0ZW0uaWRdID0gcXR5O1xuICB9XG4gIGNvbnN0IGRlc2lnbiA9IGRlc2lnbk9mKHsgLi4uc2VsZWN0aW9uLCB0aWxlczogbmV4dCB9KTtcbiAgZm9yIChjb25zdCBjaG9pY2Ugb2YgZGVzaWduQ2hvaWNlcykge1xuICAgIGlmIChjaG9pY2UgIT09IGRlc2lnbilcbiAgICAgIGZvciAoY29uc3QgaWQgb2YgZGVzaWduSWRzKGNob2ljZSkpXG4gICAgICAgIGRlbGV0ZSBuZXh0W2lkXTtcbiAgfVxuICBmb3IgKGNvbnN0IGlkIG9mIGRlc2lnbklkcyhkZXNpZ24pKVxuICAgIG5leHRbaWRdID8/PSBnZXRUaWxlKGlkKS5pbml0aWFsO1xuICBmb3IgKGNvbnN0IGl0ZW0gb2YgdGlsZXMpIHtcbiAgICBpZiAoIWl0ZW0uZGVzaWduSW5wdXQpXG4gICAgICBjb250aW51ZTtcbiAgICBpZiAobmV4dFtpdGVtLmlkXSA9PT0gdW5kZWZpbmVkKVxuICAgICAgZGVsZXRlIG5leHRbaXRlbS5kZXNpZ25JbnB1dF07XG4gICAgZWxzZVxuICAgICAgbmV4dFtpdGVtLmRlc2lnbklucHV0XSA/Pz0gMDtcbiAgfVxuICBjb25zdCBzb3VyY2UgPSBzb3VyY2VJbihuZXh0KTtcbiAgZm9yIChjb25zdCBpdGVtIG9mIHNvdXJjZVRpbGVzKCkpXG4gICAgaWYgKGl0ZW0uaWQgIT09IHNvdXJjZSlcbiAgICAgIGRlbGV0ZSBuZXh0W2l0ZW0uaWRdO1xuICBpZiAoc291cmNlID09PSB1bmRlZmluZWQpXG4gICAgZm9yIChjb25zdCBpZCBvZiBjYXRhbG9ndWVQYXJ0cylcbiAgICAgIGRlbGV0ZSBuZXh0W2lkXTtcbiAgZWxzZSB7XG4gICAgaWYgKG5leHRbc291cmNlXSAhPT0gY3VzdG9tTGV2ZWwoc291cmNlKSlcbiAgICAgIGRlbGV0ZSBuZXh0W1wiY2F0YWxvZ3VlLWN1c3RvbVwiXTtcbiAgICBlbHNlXG4gICAgICBuZXh0W1wiY2F0YWxvZ3VlLWN1c3RvbVwiXSA/Pz0gZ2V0VGlsZShcImNhdGFsb2d1ZS1jdXN0b21cIikuaW5pdGlhbDtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIGNhdGFsb2d1ZVBhcnRzKVxuICAgICAgaWYgKGlzQmxvY2tlZChuZXh0LCBpZCkpXG4gICAgICAgIGRlbGV0ZSBuZXh0W2lkXTtcbiAgfVxuICBmb3IgKGNvbnN0IGlkIG9mIGFsd2F5c09uVGlsZUlkcykge1xuICAgIGlmIChuZXh0W2lkXSA9PT0gdW5kZWZpbmVkKVxuICAgICAgbmV4dFtpZF0gPSBnZXRUaWxlKGlkKS5pbml0aWFsO1xuICB9XG4gIGNvbnN0IHBhZ2VzID0gY2xhbXBRdWFudGl0eShzZWxlY3Rpb24ud2Vic2l0ZVBhZ2VzID8/IGRlZmF1bHRXZWJzaXRlUGFnZXMsIHBhZ2VMaW1pdHMoKS5taW4sIHBhZ2VMaW1pdHMoKS5tYXgpO1xuICByZXR1cm4ge1xuICAgIHN0YXJ0aW5nUG9pbnQ6IHNlbGVjdGlvbi5zdGFydGluZ1BvaW50LFxuICAgIHdlYnNpdGVQYWdlczogcGFnZXMgPiBzdGFydGVyUGFnZUNhcCA/IHN0YXJ0ZXJQYWdlQ2FwICsgMSA6IE1hdGgubWluKGRlZmF1bHRXZWJzaXRlUGFnZXMsIHN0YXJ0ZXJQYWdlQ2FwKSxcbiAgICB0aWxlczogbmV4dFxuICB9O1xufVxudmFyIGlzUmVxdWlyZWRQYXJ0ID0gKGlkKSA9PiB7XG4gIGNvbnN0IG93bmVyID0gb3duZXJPZihpZCk7XG4gIHJldHVybiBvd25lciAhPT0gdW5kZWZpbmVkICYmIHJlcXVpcmVkUGFydHNPZihvd25lcikuaW5jbHVkZXMoaWQpO1xufTtcbmZ1bmN0aW9uIHNldFNvdXJjZShzZWxlY3Rpb24sIHNvdXJjZUlkKSB7XG4gIGxldCBzb3VyY2UgPSBnZXRUaWxlKHNvdXJjZUlkKTtcbiAgaWYgKHNvdXJjZS5kaXNhYmxlZCB8fCBzb3VyY2UuaGlkZGVuKSB7XG4gICAgY29uc3QgZmlyc3QgPSBzaGVsZlNvdXJjZSgpO1xuICAgIGlmIChzb3VyY2VJZCAhPT0gY2F0YWxvZ3VlSWQgfHwgIWZpcnN0KVxuICAgICAgcmV0dXJuIHNlbGVjdGlvbjtcbiAgICBzb3VyY2UgPSBmaXJzdDtcbiAgfVxuICBjb25zdCBuZXh0ID0geyAuLi5zZWxlY3Rpb24udGlsZXMgfTtcbiAgY29uc3QgYmVmb3JlID0gc291cmNlSW4obmV4dCk7XG4gIGxldCBsZXZlbCA9IG5leHRbc291cmNlLmlkXSA/PyBzb3VyY2UuaW5pdGlhbDtcbiAgaWYgKGJlZm9yZSAhPT0gdW5kZWZpbmVkICYmIGJlZm9yZSAhPT0gc291cmNlLmlkKSB7XG4gICAgY29uc3QgbmFtZSA9IG9wdGlvbk5hbWUodGlsZU1vZGUoZ2V0VGlsZShiZWZvcmUpLCBuZXh0W2JlZm9yZV0gPz8gMCkpO1xuICAgIGNvbnN0IHNhbWUgPSAoc291cmNlLm1vZGVzID8/IFtdKS5maW5kSW5kZXgoKG1vZGUpID0+ICFtb2RlLmRpc2FibGVkICYmIG9wdGlvbk5hbWUobW9kZSkgPT09IG5hbWUpO1xuICAgIGlmIChzYW1lICE9PSAtMSlcbiAgICAgIGxldmVsID0gc2FtZSArIDE7XG4gICAgZGVsZXRlIG5leHRbYmVmb3JlXTtcbiAgfVxuICBuZXh0W3NvdXJjZS5pZF0gPSBsZXZlbDtcbiAgcmV0dXJuIG5vcm1hbGl6ZSh7IC4uLnNlbGVjdGlvbiwgdGlsZXM6IG5leHQgfSk7XG59XG5mdW5jdGlvbiBzZXRUaWxlKHNlbGVjdGlvbiwgdGlsZUlkLCBvbikge1xuICBjb25zdCBwaWVjZSA9IGdldFRpbGUodGlsZUlkKTtcbiAgaWYgKHBpZWNlLnNvdXJjZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgaWYgKG9uKVxuICAgICAgcmV0dXJuIHNldFNvdXJjZShzZWxlY3Rpb24sIHRpbGVJZCk7XG4gICAgY29uc3QgbmV4dCA9IHsgLi4uc2VsZWN0aW9uLnRpbGVzIH07XG4gICAgZm9yIChjb25zdCBpdGVtIG9mIHNvdXJjZVRpbGVzKCkpXG4gICAgICBkZWxldGUgbmV4dFtpdGVtLmlkXTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIGNhdGFsb2d1ZVBhcnRzKVxuICAgICAgZGVsZXRlIG5leHRbaWRdO1xuICAgIHJldHVybiBub3JtYWxpemUoeyAuLi5zZWxlY3Rpb24sIHRpbGVzOiBuZXh0IH0pO1xuICB9XG4gIGlmIChwaWVjZS5kaXNhYmxlZCB8fCBwaWVjZS5oaWRkZW4pXG4gICAgcmV0dXJuIHNlbGVjdGlvbjtcbiAgaWYgKCFvbiAmJiAoaXNBbHdheXNPbih0aWxlSWQpIHx8IGlzUmVxdWlyZWRQYXJ0KHRpbGVJZCkpKVxuICAgIHJldHVybiBzZWxlY3Rpb247XG4gIGNvbnN0IG93bmVyID0gb3duZXJPZih0aWxlSWQpO1xuICBpZiAob24gJiYgb3duZXIgIT09IHVuZGVmaW5lZCAmJiAhaXNJbihzZWxlY3Rpb24udGlsZXMsIG93bmVyKSlcbiAgICByZXR1cm4gc2VsZWN0aW9uO1xuICBpZiAob24gJiYgaXNCbG9ja2VkKHNlbGVjdGlvbi50aWxlcywgdGlsZUlkKSlcbiAgICByZXR1cm4gc2VsZWN0aW9uO1xuICBjb25zdCBuZXh0ID0geyAuLi5zZWxlY3Rpb24udGlsZXMgfTtcbiAgaWYgKG9uKSB7XG4gICAgbmV4dFt0aWxlSWRdID0gcGllY2UuaW5pdGlhbDtcbiAgICBpZiAoZGVzaWduQ2hvaWNlcy5zb21lKChjaG9pY2UpID0+IGNob2ljZS5pZCA9PT0gdGlsZUlkKSkge1xuICAgICAgZm9yIChjb25zdCBjaG9pY2Ugb2YgZGVzaWduQ2hvaWNlcykge1xuICAgICAgICBpZiAoY2hvaWNlLmlkICE9PSB0aWxlSWQpXG4gICAgICAgICAgZm9yIChjb25zdCBpZCBvZiBkZXNpZ25JZHMoY2hvaWNlKSlcbiAgICAgICAgICAgIGRlbGV0ZSBuZXh0W2lkXTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG5vcm1hbGl6ZSh7IC4uLnNlbGVjdGlvbiwgdGlsZXM6IG5leHQgfSk7XG4gIH1cbiAgZGVsZXRlIG5leHRbdGlsZUlkXTtcbiAgZm9yIChjb25zdCBpZCBvZiBwYXJ0c09mW3RpbGVJZF0gPz8gW10pXG4gICAgZGVsZXRlIG5leHRbaWRdO1xuICByZXR1cm4gbm9ybWFsaXplKHsgLi4uc2VsZWN0aW9uLCB0aWxlczogbmV4dCB9KTtcbn1cbmZ1bmN0aW9uIHdpdGhEZXNpZ24oc2VsZWN0aW9uLCBkZXNpZ25JZCkge1xuICByZXR1cm4gZGVzaWduT2Yoc2VsZWN0aW9uKS5pZCA9PT0gZGVzaWduSWQgPyBzZWxlY3Rpb24gOiBzZXRUaWxlKHNlbGVjdGlvbiwgZGVzaWduSWQsIHRydWUpO1xufVxuZnVuY3Rpb24gc2V0UXVhbnRpdHkoc2VsZWN0aW9uLCB0aWxlSWQsIHF0eSkge1xuICBjb25zdCBwaWVjZSA9IGdldFRpbGUodGlsZUlkKTtcbiAgaWYgKHBpZWNlLmRpc2FibGVkIHx8IHBpZWNlLmhpZGRlbilcbiAgICByZXR1cm4gc2VsZWN0aW9uO1xuICBpZiAocXR5IDwgcGllY2UubWluKSB7XG4gICAgaWYgKGlzQWx3YXlzT24odGlsZUlkKSB8fCBpc1JlcXVpcmVkUGFydCh0aWxlSWQpKVxuICAgICAgcmV0dXJuIHNlbGVjdGlvbjtcbiAgICByZXR1cm4gc2V0VGlsZShzZWxlY3Rpb24sIHRpbGVJZCwgZmFsc2UpO1xuICB9XG4gIHJldHVybiBub3JtYWxpemUoe1xuICAgIC4uLnNlbGVjdGlvbixcbiAgICB0aWxlczogeyAuLi5zZWxlY3Rpb24udGlsZXMsIFt0aWxlSWRdOiBxdHkgfVxuICB9KTtcbn1cbmZ1bmN0aW9uIHNldFdlYnNpdGVQYWdlcyhzZWxlY3Rpb24sIHdlYnNpdGVQYWdlcykge1xuICByZXR1cm4gbm9ybWFsaXplKHsgLi4uc2VsZWN0aW9uLCB3ZWJzaXRlUGFnZXMgfSk7XG59XG5mdW5jdGlvbiBzZWxlY3Rpb25Gb3JTaGFwZShfc2hhcGUsIHdlYnNpdGVQYWdlcyA9IGRlZmF1bHRXZWJzaXRlUGFnZXMpIHtcbiAgcmV0dXJuIG5vcm1hbGl6ZSh7XG4gICAgc3RhcnRpbmdQb2ludDogXCJjbXMtcmVhY3RcIixcbiAgICB3ZWJzaXRlUGFnZXMsXG4gICAgdGlsZXM6IE9iamVjdC5mcm9tRW50cmllcyhbLi4uYWx3YXlzT25UaWxlSWRzLCAuLi5kZXNpZ25JZHMoc3RhcnRpbmdEZXNpZ24pXS5tYXAoKGlkKSA9PiBbaWQsIGdldFRpbGUoaWQpLmluaXRpYWxdKSlcbiAgfSk7XG59XG52YXIgcGFja2FnZVJhbmsgPSB7IGVzc2VudGlhbDogMCwgZ3Jvd3RoOiAxLCBwbGF0Zm9ybTogMiB9O1xuZnVuY3Rpb24gcmFpc2VQYWNrYWdlKGN1cnJlbnQsIG5leHQpIHtcbiAgcmV0dXJuIHBhY2thZ2VSYW5rW25leHRdID4gcGFja2FnZVJhbmtbY3VycmVudF0gPyBuZXh0IDogY3VycmVudDtcbn1cbmZ1bmN0aW9uIG1hdGNoZWRSdWxlcyhzZWxlY3Rpb24pIHtcbiAgcmV0dXJuIHBhY2thZ2VSdWxlcy5maWx0ZXIoKHJ1bGUpID0+IHtcbiAgICBjb25zdCBxdHkgPSBzZWxlY3Rpb24udGlsZXNbcnVsZS50aWxlSWRdO1xuICAgIGlmIChxdHkgPT09IHVuZGVmaW5lZClcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gcnVsZS5leGFjdCA/IHF0eSA9PT0gcnVsZS5hdCA6IHF0eSA+PSBydWxlLmF0O1xuICB9KTtcbn1cbmZ1bmN0aW9uIHBhY2thZ2VGb3Ioc2VsZWN0aW9uKSB7XG4gIHJldHVybiBtYXRjaGVkUnVsZXMoc2VsZWN0aW9uKS5yZWR1Y2UoKHBhY2ssIHJ1bGUpID0+IHJhaXNlUGFja2FnZShwYWNrLCBydWxlLnBhY2thZ2UpLCBcImVzc2VudGlhbFwiKTtcbn1cbmZ1bmN0aW9uIHBhY2thZ2VSZWFzb25zRm9yKHNlbGVjdGlvbikge1xuICBjb25zdCBwYWNrID0gcGFja2FnZUZvcihzZWxlY3Rpb24pO1xuICByZXR1cm4gbWF0Y2hlZFJ1bGVzKHNlbGVjdGlvbikuZmlsdGVyKChydWxlKSA9PiBydWxlLnBhY2thZ2UgPT09IHBhY2spLm1hcCgocnVsZSkgPT4gYCR7cnVsZS5yZWFzb24oc2VsZWN0aW9uLnRpbGVzW3J1bGUudGlsZUlkXSA/PyAwKX0g4oaSICR7Z2V0UGFyY2VsKHBhY2spLmxhYmVsfWApO1xufVxudmFyIGFpVmFyaWFudHNMaW5lSWQgPSBtYWRlTGluZUlkcy52YXJpYW50cztcbnZhciBtYW5hZ2VtZW50TGluZUlkID0gbWFkZUxpbmVJZHMubWFuYWdlbWVudDtcbmZ1bmN0aW9uIHByaWNlKHNlbGVjdGlvbikge1xuICBjb25zdCBwYXJjZWwgPSBnZXRQYXJjZWwocGFja2FnZUZvcihzZWxlY3Rpb24pKTtcbiAgY29uc3QgZXh0cmFUaWxlSWRzID0gW107XG4gIGNvbnN0IGxpbmVzID0gW107XG4gIGxldCBwYXJjZWxPcGVuID0gMDtcbiAgbGV0IGxpc3RPcGVuID0gMDtcbiAgbGV0IHNpZGUgPSAwO1xuICBmb3IgKGNvbnN0IGdyb3VwIG9mIGdyb3Vwcykge1xuICAgIGZvciAoY29uc3QgaXRlbSBvZiB0aWxlc0luR3JvdXAoZ3JvdXAuaWQpKSB7XG4gICAgICBjb25zdCBxdHkgPSBzZWxlY3Rpb24udGlsZXNbaXRlbS5pZF07XG4gICAgICBpZiAocXR5ID09PSB1bmRlZmluZWQgfHwgaXRlbS5ncm91cCA9PT0gXCJkZXNpZ25cIiB8fCBpdGVtLmRlc2lnbk9mIHx8IGl0ZW0uY291bnRzKVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIGNvbnN0IHRpbWVzID0gdGltZXNPZihzZWxlY3Rpb24sIGl0ZW0pO1xuICAgICAgY29uc3Qgb3BlbiA9IGhvdXJzRm9yKGl0ZW0sIHF0eSwgc2VsZWN0aW9uKSAqIHRpbWVzO1xuICAgICAgbGlzdE9wZW4gKz0gb3BlbjtcbiAgICAgIGNvbnN0IGlzQ29udGVudCA9IGl0ZW0uYnVja2V0ID09PSBcImNvbnRlbnRcIjtcbiAgICAgIGlmIChpc0NvbnRlbnQpXG4gICAgICAgIHNpZGUgKz0gb3BlbjtcbiAgICAgIGVsc2VcbiAgICAgICAgcGFyY2VsT3BlbiArPSBvcGVuO1xuICAgICAgY29uc3QgbW9kZSA9IG1vZGVMYWJlbChpdGVtLCBxdHkpO1xuICAgICAgbGluZXMucHVzaCh7XG4gICAgICAgIGlkOiBpdGVtLmlkLFxuICAgICAgICBpdGVtOiBpdGVtLmRlc2lnbk9mID8/IGl0ZW0uaWQsXG4gICAgICAgIGxhYmVsOiBpdGVtLmxhYmVsLFxuICAgICAgICBxdHk6IHRpbWVzID4gMSA/IHRpbWVzIDogcXR5LFxuICAgICAgICAuLi5pdGVtLnN0ZXBwZWQgJiYgaXRlbS5pbmNsdWRlZEluQmFzZSA+IDAgPyB7IGluY2x1ZGVkOiBpdGVtLmluY2x1ZGVkSW5CYXNlIH0gOiB7fSxcbiAgICAgICAgLi4uaXRlbS51bml0ID8geyB1bml0OiBpdGVtLnVuaXQgfSA6IHRpbWVzID4gMSA/IHsgdW5pdDogY291bnRVbml0KGl0ZW0pIH0gOiB7fSxcbiAgICAgICAgLi4ubW9kZSA/IHsgbW9kZSB9IDoge30sXG4gICAgICAgIG9wZW5Ib3Vyczogcm91bmRIb3VycyhvcGVuKSxcbiAgICAgICAgYmlsbGVkSG91cnM6IHJvdW5kSG91cnMob3BlbiksXG4gICAgICAgIGV4dHJhOiBmYWxzZSxcbiAgICAgICAgYnVja2V0OiBpdGVtLmJ1Y2tldFxuICAgICAgfSk7XG4gICAgfVxuICB9XG4gIGNvbnN0IHB1c2hGZWVkYmFjayA9IChpZCkgPT4ge1xuICAgIGNvbnN0IHF0eSA9IHNlbGVjdGlvbi50aWxlc1tpZF07XG4gICAgaWYgKHF0eSA9PT0gdW5kZWZpbmVkKVxuICAgICAgcmV0dXJuO1xuICAgIGNvbnN0IHJvdW5kcyA9IGdldFRpbGUoaWQpO1xuICAgIGNvbnN0IGV4dHJhID0gTWF0aC5tYXgoMCwgcXR5IC0gcm91bmRzLmluY2x1ZGVkSW5CYXNlKTtcbiAgICBjb25zdCBob3VycyA9IGV4dHJhICogcm91bmRzLmJ1aWxkLmN1c3RvbTtcbiAgICBsaXN0T3BlbiArPSBob3VycztcbiAgICBwYXJjZWxPcGVuICs9IGhvdXJzO1xuICAgIGxpbmVzLnB1c2goe1xuICAgICAgaWQsXG4gICAgICBsYWJlbDogXCJGZWVkYmFja1wiLFxuICAgICAgcXR5LFxuICAgICAgaW5jbHVkZWQ6IHJvdW5kcy5pbmNsdWRlZEluQmFzZSxcbiAgICAgIHVuaXQ6IFwicm91bmRzXCIsXG4gICAgICBvcGVuSG91cnM6IGhvdXJzLFxuICAgICAgYmlsbGVkSG91cnM6IGhvdXJzLFxuICAgICAgZXh0cmE6IGZhbHNlLFxuICAgICAgYnVja2V0OiBcImRlc2lnblwiXG4gICAgfSk7XG4gIH07XG4gIGNvbnN0IGNob2ljZSA9IGNob2ljZU9mKHNlbGVjdGlvbik7XG4gIGNvbnN0IHBhcnRzID0gY2hvaWNlID09PSBcIm5vbmVcIiA/IFtdIDogZGVzaWduUGFydHMoY2hvaWNlLCBhbW91bnRPZihzZWxlY3Rpb24pKTtcbiAgY29uc3QgZW50ZXJlZCA9IHRpbGVzLmZsYXRNYXAoKGl0ZW0pID0+IHtcbiAgICBjb25zdCBxdHkgPSBzZWxlY3Rpb24udGlsZXNbaXRlbS5pZF07XG4gICAgaWYgKCFpdGVtLmRlc2lnbk9mIHx8IHF0eSA9PT0gdW5kZWZpbmVkKVxuICAgICAgcmV0dXJuIFtdO1xuICAgIHJldHVybiBbeyBpZDogaXRlbS5pZCwgaXRlbTogaXRlbS5kZXNpZ25PZiwgbGFiZWw6IGl0ZW0ubGFiZWwsIHF0eSwgaG91cnM6IHF0eSB9XTtcbiAgfSk7XG4gIGNvbnN0IHBsYWNlID0gbmV3IE1hcCh0aWxlcy5tYXAoKGl0ZW0sIGluZGV4KSA9PiBbaXRlbS5pZCwgaW5kZXhdKSk7XG4gIGNvbnN0IGRlc2lnbkxpbmVzID0gWy4uLnBhcnRzLCAuLi5lbnRlcmVkXS5zb3J0KChhLCBiKSA9PiAocGxhY2UuZ2V0KGEuaXRlbSkgPz8gMCkgLSAocGxhY2UuZ2V0KGIuaXRlbSkgPz8gMCkpO1xuICBmb3IgKGNvbnN0IHBhcnQgb2YgZGVzaWduTGluZXMpIHtcbiAgICBsaXN0T3BlbiArPSBwYXJ0LmhvdXJzO1xuICAgIHBhcmNlbE9wZW4gKz0gcGFydC5ob3VycztcbiAgICBsaW5lcy5wdXNoKHtcbiAgICAgIGlkOiBwYXJ0LmlkLFxuICAgICAgaXRlbTogcGFydC5pdGVtLFxuICAgICAgbGFiZWw6IHBhcnQubGFiZWwsXG4gICAgICBxdHk6IHBhcnQucXR5LFxuICAgICAgLi4ucGFydC51bml0ID8geyB1bml0OiBwYXJ0LnVuaXQgfSA6IHt9LFxuICAgICAgLi4ucGFydC5tb2RlID8geyBtb2RlOiBwYXJ0Lm1vZGUgfSA6IHt9LFxuICAgICAgb3BlbkhvdXJzOiBwYXJ0LmhvdXJzLFxuICAgICAgYmlsbGVkSG91cnM6IHBhcnQuaG91cnMsXG4gICAgICBleHRyYTogZmFsc2UsXG4gICAgICBidWNrZXQ6IFwiZGVzaWduXCJcbiAgICB9KTtcbiAgfVxuICBjb25zdCBhaVZhcmlhbnRzID0gc2VsZWN0aW9uLnRpbGVzW1wiYWktZGVzaWduXCJdO1xuICBpZiAoYWlWYXJpYW50cyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgY29uc3QgZXh0cmFWYXJpYW50cyA9IE1hdGgubWF4KDAsIGFpVmFyaWFudHMgLSBnZXRUaWxlKFwiYWktZGVzaWduXCIpLmluY2x1ZGVkSW5CYXNlKTtcbiAgICBjb25zdCBiYXNlRGVzaWduID0gcGFydHMucmVkdWNlKChzdW0sIHBhcnQpID0+IHN1bSArIHBhcnQuaG91cnMsIDApO1xuICAgIGNvbnN0IHZhcmlhbnRIb3VycyA9IGV4dHJhVmFyaWFudHMgKiBhaVZhcmlhbnRIb3VycyhiYXNlRGVzaWduKTtcbiAgICBsaXN0T3BlbiArPSB2YXJpYW50SG91cnM7XG4gICAgcGFyY2VsT3BlbiArPSB2YXJpYW50SG91cnM7XG4gICAgbGluZXMucHVzaCh7XG4gICAgICBpZDogYWlWYXJpYW50c0xpbmVJZCxcbiAgICAgIGxhYmVsOiBcIlZhcmlhbnRzXCIsXG4gICAgICBxdHk6IGFpVmFyaWFudHMsXG4gICAgICBpbmNsdWRlZDogZ2V0VGlsZShcImFpLWRlc2lnblwiKS5pbmNsdWRlZEluQmFzZSxcbiAgICAgIHVuaXQ6IFwiZGVzaWduc1wiLFxuICAgICAgb3BlbkhvdXJzOiB2YXJpYW50SG91cnMsXG4gICAgICBiaWxsZWRIb3VyczogdmFyaWFudEhvdXJzLFxuICAgICAgZXh0cmE6IGZhbHNlLFxuICAgICAgYnVja2V0OiBcImRlc2lnblwiXG4gICAgfSk7XG4gIH1cbiAgZm9yIChjb25zdCBpZCBvZiBmZWVkYmFja0lkcylcbiAgICBwdXNoRmVlZGJhY2soaWQpO1xuICBjb25zdCBwZXJjZW50ID0gbWFuYWdlbWVudFBlcmNlbnQoKTtcbiAgY29uc3QgYmFzZSA9IGxpbmVzLmZpbHRlcigobGluZSkgPT4gbGluZS5idWNrZXQgIT09IFwicHJvamVjdFwiKS5yZWR1Y2UoKHN1bSwgbGluZSkgPT4gc3VtICsgbGluZS5vcGVuSG91cnMsIDApO1xuICBjb25zdCBzaGFyZSA9IGNsaWVudERlc2lnblBlcmNlbnQoKTtcbiAgY29uc3QgY3VzdG9tRGVzaWduID0gY2hvaWNlID09PSBcIm5vbmVcIiA/IGRlc2lnblBhcnRzKFwiY3VzdG9tXCIsIGFtb3VudE9mKHNlbGVjdGlvbikpLnJlZHVjZSgoc3VtLCBwYXJ0KSA9PiBzdW0gKyBwYXJ0LmhvdXJzLCAwKSA6IDA7XG4gIGNvbnN0IGNsaWVudERlc2lnbiA9IGNsaWVudERlc2lnbkhvdXJzKGN1c3RvbURlc2lnbiwgc2hhcmUpO1xuICBjb25zdCBtYW5hZ2VtZW50ID0gbWFuYWdlbWVudEhvdXJzKGJhc2UgKyBjbGllbnREZXNpZ24sIHBlcmNlbnQpO1xuICBsaXN0T3BlbiArPSBtYW5hZ2VtZW50O1xuICBwYXJjZWxPcGVuICs9IG1hbmFnZW1lbnQ7XG4gIGxpbmVzLnB1c2goe1xuICAgIGlkOiBtYW5hZ2VtZW50TGluZUlkLFxuICAgIGxhYmVsOiBcIlByb2plY3QgbWFuYWdlbWVudFwiLFxuICAgIHF0eTogMSxcbiAgICBtb2RlOiBjbGllbnREZXNpZ24gPiAwID8gYCR7Zm9ybWF0SG91cnMocGVyY2VudCl9JSBvZiAke2Zvcm1hdEhvdXJzKGJhc2UgKyBjbGllbnREZXNpZ24pfWggKCR7Zm9ybWF0SG91cnMoYmFzZSl9aCArICR7Zm9ybWF0SG91cnMoc2hhcmUpfSUgb2YgJHtmb3JtYXRIb3VycyhjdXN0b21EZXNpZ24pfWggY2xpZW50IGRlc2lnbilgIDogYCR7Zm9ybWF0SG91cnMocGVyY2VudCl9JSBvZiAke2Zvcm1hdEhvdXJzKGJhc2UpfWhgLFxuICAgIG9wZW5Ib3VyczogbWFuYWdlbWVudCxcbiAgICBiaWxsZWRIb3VyczogbWFuYWdlbWVudCxcbiAgICBleHRyYTogZmFsc2UsXG4gICAgYnVja2V0OiBcInByb2plY3RcIlxuICB9KTtcbiAgY29uc3QgaG91cnMgPSByb3VuZEhvdXJzKHBhcmNlbE9wZW4gKyBzaWRlKTtcbiAgY29uc3QgZGVzaWduSG91cnMgPSBzdW1CdWNrZXQobGluZXMsIFwiZGVzaWduXCIpO1xuICBjb25zdCBjb250ZW50SG91cnMgPSBzdW1CdWNrZXQobGluZXMsIFwiY29udGVudFwiKTtcbiAgY29uc3QgcHJvamVjdEhvdXJzID0gc3VtQnVja2V0KGxpbmVzLCBcInByb2plY3RcIik7XG4gIGNvbnN0IGltcGxlbWVudGF0aW9uT3BlbkhvdXJzID0gc3VtQnVja2V0KGxpbmVzLCBcImltcGxlbWVudGF0aW9uXCIpO1xuICBjb25zdCBpbXBsZW1lbnRhdGlvbkhvdXJzID0gc3VtQmlsbGVkKGxpbmVzLCBcImltcGxlbWVudGF0aW9uXCIpO1xuICBjb25zdCBwYWNrYWdlT3BlbkhvdXJzID0gcm91bmRIb3VycyhpbXBsZW1lbnRhdGlvbk9wZW5Ib3VycyArIGRlc2lnbkhvdXJzICsgcHJvamVjdEhvdXJzKTtcbiAgY29uc3QgcGFja2FnZUhvdXJzID0gcm91bmRIb3Vycyhob3VycyAtIGNvbnRlbnRIb3Vycyk7XG4gIGNvbnN0IG9wZW5Ib3VycyA9IHJvdW5kSG91cnMobGlzdE9wZW4pO1xuICByZXR1cm4ge1xuICAgIHBhcmNlbCxcbiAgICBzaGFwZTogcGFyY2VsLmlkLFxuICAgIGxhYmVsOiBwYXJjZWwubGFiZWwsXG4gICAgZXh0cmFUaWxlSWRzLFxuICAgIGV4dHJhQ291bnQ6IGV4dHJhVGlsZUlkcy5sZW5ndGgsXG4gICAgZm91bmRhdGlvbkhvdXJzOiAwLFxuICAgIG9wZW5Ib3VycyxcbiAgICBob3VycyxcbiAgICBzYXZlZEhvdXJzOiByb3VuZEhvdXJzKG9wZW5Ib3VycyAtIGhvdXJzKSxcbiAgICBkZXNpZ25Ib3VycyxcbiAgICBpbXBsZW1lbnRhdGlvbkhvdXJzLFxuICAgIGltcGxlbWVudGF0aW9uT3BlbkhvdXJzLFxuICAgIHBhY2thZ2VPcGVuSG91cnMsXG4gICAgcGFja2FnZUhvdXJzLFxuICAgIGNvbnRlbnRIb3VycyxcbiAgICBwcm9qZWN0SG91cnMsXG4gICAgbGluZXNcbiAgfTtcbn1cbmZ1bmN0aW9uIHN1bUJ1Y2tldChsaW5lcywgYnVja2V0KSB7XG4gIHJldHVybiByb3VuZEhvdXJzKGxpbmVzLmZpbHRlcigobGluZSkgPT4gbGluZS5idWNrZXQgPT09IGJ1Y2tldCkucmVkdWNlKChzdW0sIGxpbmUpID0+IHN1bSArIGxpbmUub3BlbkhvdXJzLCAwKSk7XG59XG5mdW5jdGlvbiBzdW1CaWxsZWQobGluZXMsIGJ1Y2tldCkge1xuICByZXR1cm4gcm91bmRIb3VycyhsaW5lcy5maWx0ZXIoKGxpbmUpID0+IGxpbmUuYnVja2V0ID09PSBidWNrZXQpLnJlZHVjZSgoc3VtLCBsaW5lKSA9PiBzdW0gKyBsaW5lLmJpbGxlZEhvdXJzLCAwKSk7XG59XG5mdW5jdGlvbiBwYWdlSGl0cyhzZWxlY3Rpb24pIHtcbiAgY29uc3QgaGl0ID0gcGFnZUVkaXRpb24oc2VsZWN0aW9uLndlYnNpdGVQYWdlcyk7XG4gIHJldHVybiBoaXQgPyBbaGl0XSA6IFtdO1xufVxuZnVuY3Rpb24gZWRpdGlvbk9mKHNlbGVjdGlvbikge1xuICBsZXQgZWRpdGlvbiA9IFwic3RhcnRlclwiO1xuICBjb25zdCBwYWdlcyA9IHBhZ2VIaXRzKHNlbGVjdGlvbik7XG4gIGNvbnN0IGhpdHMgPSBbXG4gICAge1xuICAgICAgZWRpdGlvbjogXCJzdGFydGVyXCIsXG4gICAgICByZWFzb246IFwiQ29udGVudCBIdWIgU3RhcnRlciByZW1vdmVzIEh1YlNwb3QgYnJhbmRpbmcuXCJcbiAgICB9LFxuICAgIC4uLnBhZ2VzXG4gIF07XG4gIGZvciAoY29uc3QgW2lkLCBxdHldIG9mIE9iamVjdC5lbnRyaWVzKHNlbGVjdGlvbi50aWxlcykpIHtcbiAgICBoaXRzLnB1c2goZ2V0VGlsZShpZCkucnVsZS5hdChxdHkpKTtcbiAgfVxuICBmb3IgKGNvbnN0IGhpdCBvZiBoaXRzKSB7XG4gICAgaWYgKGVkaXRpb25SYW5rW2hpdC5lZGl0aW9uXSA+IGVkaXRpb25SYW5rW2VkaXRpb25dKVxuICAgICAgZWRpdGlvbiA9IGhpdC5lZGl0aW9uO1xuICB9XG4gIGNvbnN0IHJlYXNvbnMgPSBbXG4gICAgLi4ubmV3IFNldChoaXRzLmZpbHRlcigoaGl0KSA9PiBoaXQuZWRpdGlvbiA9PT0gZWRpdGlvbiAmJiBoaXQucmVhc29uLmxlbmd0aCA+IDApLm1hcCgoaGl0KSA9PiBoaXQucmVhc29uKSlcbiAgXTtcbiAgZm9yIChjb25zdCBoaXQgb2YgcGFnZXMpIHtcbiAgICBpZiAoIXJlYXNvbnMuaW5jbHVkZXMoaGl0LnJlYXNvbikpXG4gICAgICByZWFzb25zLnB1c2goaGl0LnJlYXNvbik7XG4gIH1cbiAgcmV0dXJuIHsgZWRpdGlvbiwgcmVhc29ucyB9O1xufVxudmFyIGh1Yk9yZGVyID0gW1xuICBcIm1hcmtldGluZ1wiLFxuICBcInNlcnZpY2VcIixcbiAgXCJzYWxlc1wiLFxuICBcImNvbW1lcmNlXCIsXG4gIFwib3BlcmF0aW9uc1wiLFxuICBcImNybVwiXG5dO1xuZnVuY3Rpb24gaHVic09mKHNlbGVjdGlvbikge1xuICBjb25zdCBieUh1YiA9IG5ldyBNYXA7XG4gIGZvciAoY29uc3QgW2lkLCBxdHldIG9mIE9iamVjdC5lbnRyaWVzKHNlbGVjdGlvbi50aWxlcykpIHtcbiAgICBpZiAocXR5ID09PSB1bmRlZmluZWQpXG4gICAgICBjb250aW51ZTtcbiAgICBjb25zdCBodWIgPSBnZXRUaWxlKGlkKS5odWI7XG4gICAgaWYgKCFodWIpXG4gICAgICBjb250aW51ZTtcbiAgICBjb25zdCBjdXJyZW50ID0gYnlIdWIuZ2V0KGh1Yi5pZCk7XG4gICAgaWYgKCFjdXJyZW50KSB7XG4gICAgICBieUh1Yi5zZXQoaHViLmlkLCB7XG4gICAgICAgIGlkOiBodWIuaWQsXG4gICAgICAgIGVkaXRpb246IGh1Yi5lZGl0aW9uLFxuICAgICAgICB0aXRsZTogYCR7aHViTmFtZVtodWIuaWRdfSAke2VkaXRpb25MYWJlbFtodWIuZWRpdGlvbl19YCxcbiAgICAgICAgZGV0YWlsczogW2h1Yi5kZXRhaWxdXG4gICAgICB9KTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBpZiAoIWN1cnJlbnQuZGV0YWlscy5pbmNsdWRlcyhodWIuZGV0YWlsKSlcbiAgICAgIGN1cnJlbnQuZGV0YWlscy5wdXNoKGh1Yi5kZXRhaWwpO1xuICAgIGlmIChlZGl0aW9uUmFua1todWIuZWRpdGlvbl0gPiBlZGl0aW9uUmFua1tjdXJyZW50LmVkaXRpb25dKSB7XG4gICAgICBjdXJyZW50LmVkaXRpb24gPSBodWIuZWRpdGlvbjtcbiAgICAgIGN1cnJlbnQudGl0bGUgPSBgJHtodWJOYW1lW2h1Yi5pZF19ICR7ZWRpdGlvbkxhYmVsW2h1Yi5lZGl0aW9uXX1gO1xuICAgIH1cbiAgfVxuICByZXR1cm4gaHViT3JkZXIuZmxhdE1hcCgoaWQpID0+IHtcbiAgICBjb25zdCBiYWRnZSA9IGJ5SHViLmdldChpZCk7XG4gICAgcmV0dXJuIGJhZGdlID8gW2JhZGdlXSA6IFtdO1xuICB9KTtcbn1cbmZ1bmN0aW9uIHBhZ2VTcGVlZE9mKHNlbGVjdGlvbikge1xuICBsZXQgbW9iaWxlID0gOTA7XG4gIGxldCBkZXNrdG9wID0gOTY7XG4gIGxldCBhY2Nlc3NpYmlsaXR5ID0gOTY7XG4gIGxldCBzZW8gPSA5NDtcbiAgY29uc3Qgc2VjdXJpdHkgPSA5NTtcbiAgY29uc3Qgbm90ZXMgPSBbXTtcbiAgY29uc3Qgc2VjdGlvbnMgPSBzZWxlY3Rpb24udGlsZXMuc2VjdGlvbnMgPz8gMDtcbiAgaWYgKHNlY3Rpb25zID4gMTQpIHtcbiAgICBtb2JpbGUgLT0gNTtcbiAgICBkZXNrdG9wIC09IDI7XG4gICAgbm90ZXMucHVzaChcIlBlcmZvcm1hbmNlOiBhIGxvbmcgcnVuIG9mIHNlY3Rpb25zIHdlaWdocyBtb3JlIG9uIGEgcGhvbmUuXCIpO1xuICB9XG4gIGlmICgoc2VsZWN0aW9uLnRpbGVzW1wiY3VzdG9tLWZvcm1zXCJdID8/IDApID4gMCkge1xuICAgIGFjY2Vzc2liaWxpdHkgLT0gMTtcbiAgICBub3Rlcy5wdXNoKFwiQWNjZXNzaWJpbGl0eTogZm9ybXMgbmVlZCBsYWJlbHMsIGVycm9ycywgYW5kIGEgdmlzaWJsZSBmb2N1cyBzdGF0ZS5cIik7XG4gIH1cbiAgaWYgKHNlbGVjdGlvbi50aWxlc1tcImJsb2ctcG9zdFwiXSAhPT0gdW5kZWZpbmVkKVxuICAgIHNlbyArPSAyO1xuICBpZiAoKHNlbGVjdGlvbi50aWxlcy5sYW5ndWFnZXMgPz8gMSkgPiAxKSB7XG4gICAgc2VvICs9IDE7XG4gICAgbm90ZXMucHVzaChcIlNFTzogZWFjaCBsYW5ndWFnZSBuZWVkcyBocmVmbGFuZy4gVGhhdCB3b3JrIGlzIGluIHRoZSBsYW5ndWFnZSBob3Vycy5cIik7XG4gIH1cbiAgaWYgKHNlbGVjdGlvbi53ZWJzaXRlUGFnZXMgPiBzdGFydGVyUGFnZUNhcCkge1xuICAgIHNlbyAtPSAxO1xuICAgIG5vdGVzLnB1c2goXCJTRU86IGEgbGFyZ2VyIHNpdGUgbmVlZHMgdW5pcXVlIHRpdGxlcyBhbmQgYSBjaGVja2VkIHNpdGVtYXAuXCIpO1xuICB9XG4gIGNvbnN0IGNsYW1wID0gKHNjb3JlKSA9PiBNYXRoLm1pbigxMDAsIE1hdGgubWF4KDM1LCBzY29yZSkpO1xuICBpZiAobm90ZXMubGVuZ3RoID09PSAwKSB7XG4gICAgbm90ZXMucHVzaChcIkEgbGlnaHQgYnVpbGQ6IGxhYmVsbGVkIGNvbnRyb2xzLCBvbmUgbGFuZ3VhZ2UsIG5vIHRoaXJkLXBhcnR5IHBsYXllci5cIik7XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBtb2JpbGU6IGNsYW1wKG1vYmlsZSksXG4gICAgZGVza3RvcDogY2xhbXAoZGVza3RvcCksXG4gICAgYWNjZXNzaWJpbGl0eTogY2xhbXAoYWNjZXNzaWJpbGl0eSksXG4gICAgc2VvOiBjbGFtcChzZW8pLFxuICAgIHNlY3VyaXR5OiBjbGFtcChzZWN1cml0eSksXG4gICAgbm90ZXNcbiAgfTtcbn1cbmZ1bmN0aW9uIHF1b3RlKGlucHV0KSB7XG4gIGNvbnN0IHNlbGVjdGlvbiA9IG5vcm1hbGl6ZShpbnB1dCk7XG4gIGNvbnN0IHByaWNlZCA9IHByaWNlKHNlbGVjdGlvbik7XG4gIGNvbnN0IHsgZWRpdGlvbiwgcmVhc29ucyB9ID0gZWRpdGlvbk9mKHNlbGVjdGlvbik7XG4gIGxldCB1c3VhbEVkaXRpb25XYXJuaW5nID0gbnVsbDtcbiAgaWYgKHByaWNlZC5wYXJjZWwgJiYgZWRpdGlvblJhbmtbZWRpdGlvbl0gPiBlZGl0aW9uUmFua1twcmljZWQucGFyY2VsLnVzdWFsRWRpdGlvbl0pIHtcbiAgICBjb25zdCBiZWNhdXNlID0gcmVhc29ucy5qb2luKFwiIFwiKTtcbiAgICBjb25zdCBuZWVkID0gZWRpdGlvbkxhYmVsW2VkaXRpb25dO1xuICAgIGNvbnN0IHVzdWFsID0gZWRpdGlvbkxhYmVsW3ByaWNlZC5wYXJjZWwudXN1YWxFZGl0aW9uXTtcbiAgICB1c3VhbEVkaXRpb25XYXJuaW5nID0gYmVjYXVzZSA/IGAke3ByaWNlZC5wYXJjZWwubGFiZWx9IGlzIHVzdWFsbHkgQ29udGVudCBIdWIgJHt1c3VhbH0uIFRoaXMgc2V0IG5lZWRzICR7bmVlZH06ICR7YmVjYXVzZX1gIDogYCR7cHJpY2VkLnBhcmNlbC5sYWJlbH0gaXMgdXN1YWxseSBDb250ZW50IEh1YiAke3VzdWFsfS4gVGhpcyBzZXQgbmVlZHMgJHtuZWVkfS5gO1xuICB9XG4gIGNvbnN0IHJlc3RvcmUgPSBudWxsO1xuICBjb25zdCBwYWNrYWdlUmVhc29ucyA9IHBhY2thZ2VSZWFzb25zRm9yKHNlbGVjdGlvbik7XG4gIGNvbnN0IGRpc2NvdW50ID0gZGlzY291bnRPZihzZWxlY3Rpb24sIHByaWNlZC5ob3Vycyk7XG4gIHJldHVybiB7XG4gICAgc2VsZWN0aW9uLFxuICAgIHN0YXJ0aW5nUG9pbnQ6IGdldFN0YXJ0aW5nUG9pbnQoc2VsZWN0aW9uLnN0YXJ0aW5nUG9pbnQpLFxuICAgIHNoYXBlOiBwcmljZWQuc2hhcGUsXG4gICAgbGFiZWw6IHByaWNlZC5sYWJlbCxcbiAgICBwYXJjZWw6IHByaWNlZC5wYXJjZWwsXG4gICAgZXh0cmFUaWxlSWRzOiBwcmljZWQuZXh0cmFUaWxlSWRzLFxuICAgIGV4dHJhQ291bnQ6IHByaWNlZC5leHRyYUNvdW50LFxuICAgIGZvdW5kYXRpb25Ib3VyczogcHJpY2VkLmZvdW5kYXRpb25Ib3VycyxcbiAgICBvcGVuSG91cnM6IHByaWNlZC5vcGVuSG91cnMsXG4gICAgaG91cnM6IHByaWNlZC5ob3VycyxcbiAgICBzYXZlZEhvdXJzOiBwcmljZWQuc2F2ZWRIb3VycyxcbiAgICBkZXNpZ25Ib3VyczogcHJpY2VkLmRlc2lnbkhvdXJzLFxuICAgIGltcGxlbWVudGF0aW9uSG91cnM6IHByaWNlZC5pbXBsZW1lbnRhdGlvbkhvdXJzLFxuICAgIGltcGxlbWVudGF0aW9uT3BlbkhvdXJzOiBwcmljZWQuaW1wbGVtZW50YXRpb25PcGVuSG91cnMsXG4gICAgcGFja2FnZU9wZW5Ib3VyczogcHJpY2VkLnBhY2thZ2VPcGVuSG91cnMsXG4gICAgcGFja2FnZUhvdXJzOiBwcmljZWQucGFja2FnZUhvdXJzLFxuICAgIGNvbnRlbnRIb3VyczogcHJpY2VkLmNvbnRlbnRIb3VycyxcbiAgICBwcm9qZWN0SG91cnM6IHByaWNlZC5wcm9qZWN0SG91cnMsXG4gICAgZGlzY291bnQsXG4gICAgdG90YWxIb3Vyczogcm91bmRIb3VycyhwcmljZWQuaG91cnMgLSAoZGlzY291bnQ/LmhvdXJzID8/IDApKSxcbiAgICBwYWNrYWdlUmVhc29ucyxcbiAgICBlZGl0aW9uLFxuICAgIGVkaXRpb25SZWFzb25zOiByZWFzb25zLFxuICAgIHVzdWFsRWRpdGlvbldhcm5pbmcsXG4gICAgaHViczogaHVic09mKHNlbGVjdGlvbiksXG4gICAgbGluZXM6IHByaWNlZC5saW5lcyxcbiAgICByZXN0b3JlLFxuICAgIHBhZ2VTcGVlZDogcGFnZVNwZWVkT2Yoc2VsZWN0aW9uKVxuICB9O1xufVxuZnVuY3Rpb24gc3RlcE9mTGluZShsaW5lKSB7XG4gIGlmIChsaW5lLmJ1Y2tldCA9PT0gXCJkZXNpZ25cIilcbiAgICByZXR1cm4gXCJkZXNpZ25cIjtcbiAgaWYgKGxpbmUuYnVja2V0ID09PSBcImNvbnRlbnRcIilcbiAgICByZXR1cm4gXCJjb250ZW50XCI7XG4gIGlmIChsaW5lLmlkID09PSBcImxhbmd1YWdlc1wiKVxuICAgIHJldHVybiBcImxhbmd1YWdlc1wiO1xuICBpZiAobGluZS5pZCA9PT0gbWFuYWdlbWVudExpbmVJZClcbiAgICByZXR1cm4gXCJiYXNpY3NcIjtcbiAgcmV0dXJuIGJhc2ljc1RpbGVJZHMuc29tZSgoaWQpID0+IGlkID09PSBsaW5lLmlkKSA/IFwiYmFzaWNzXCIgOiBcImFkZG9uc1wiO1xufVxuZnVuY3Rpb24gc3RlcEhvdXJzKHJlc3VsdCwgc3RlcCwgYnVja2V0KSB7XG4gIHJldHVybiByb3VuZEhvdXJzKHJlc3VsdC5saW5lcy5maWx0ZXIoKGxpbmUpID0+IHN0ZXBPZkxpbmUobGluZSkgPT09IHN0ZXAgJiYgKCFidWNrZXQgfHwgbGluZS5idWNrZXQgPT09IGJ1Y2tldCkpLnJlZHVjZSgoc3VtLCBsaW5lKSA9PiBzdW0gKyBsaW5lLm9wZW5Ib3VycywgMCkpO1xufVxuZnVuY3Rpb24gYWlEZXNpZ25Ib3VycyhyZXN1bHQpIHtcbiAgcmV0dXJuIHJlc3VsdC5saW5lcy5maWx0ZXIoKGxpbmUpID0+IGxpbmUuYnVja2V0ID09PSBcImRlc2lnblwiICYmIGxpbmUuaWQgPT09IGBhaS0ke2xpbmUuaXRlbX1gKS5yZWR1Y2UoKHN1bSwgbGluZSkgPT4gc3VtICsgbGluZS5vcGVuSG91cnMsIDApO1xufVxuZnVuY3Rpb24gYWlWYXJpYW50Q29zdChyZXN1bHQpIHtcbiAgcmV0dXJuIGFpVmFyaWFudEhvdXJzKGFpRGVzaWduSG91cnMocmVzdWx0KSk7XG59XG52YXIgbGlua2VkQmFzaWNzID0gW1widGVtcGxhdGVzXCIsIFwic2VjdGlvbnNcIiwgXCJtZW51XCIsIFwibGFuZ3VhZ2VzXCIsIFwidHJhaW5pbmdcIl07XG5mdW5jdGlvbiBmaXhlZENvdW50KGRlc2lnbikge1xuICBjb25zdCBjaG9pY2UgPSBkZXNpZ25DaG9pY2VzW2Rlc2lnbl07XG4gIGlmICghY2hvaWNlKVxuICAgIHJldHVybiAtMTtcbiAgcmV0dXJuIChjaG9pY2UuZmVlZGJhY2tJZCA/IDEgOiAwKSArIChjaG9pY2Uua2luZCA9PT0gXCJhaVwiID8gMSA6IDApICsgbGlua2VkQmFzaWNzLmxlbmd0aDtcbn1cbmZ1bmN0aW9uIGxpbmtOdW1iZXIoaXRlbSwgcXR5KSB7XG4gIGlmIChpdGVtLm1vZGVzKVxuICAgIHJldHVybiBpdGVtLm1vZGVzW3F0eSAtIDFdPy52YWx1ZSA/PyAxO1xuICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChxdHkpIC0gaXRlbS5taW4pICsgMTtcbn1cbmZ1bmN0aW9uIGZyb21MaW5rTnVtYmVyKGl0ZW0sIHZhbHVlKSB7XG4gIGlmIChpdGVtLm1vZGVzKVxuICAgIHJldHVybiBpdGVtLm1vZGVzLmZpbmRJbmRleCgobW9kZSkgPT4gbW9kZS52YWx1ZSA9PT0gdmFsdWUpICsgMSB8fCBpdGVtLmluaXRpYWw7XG4gIHJldHVybiB2YWx1ZSAtIDEgKyBpdGVtLm1pbjtcbn1cbnZhciBpc0NvZGVkID0gKGlkKSA9PiAhaXNBbHdheXNPbihpZCkgJiYgIWRlc2lnbkNob2ljZXMuc29tZSgoY2hvaWNlKSA9PiBkZXNpZ25JZHMoY2hvaWNlKS5pbmNsdWRlcyhpZCkpO1xuZnVuY3Rpb24gZW5jb2RlU2VsZWN0aW9uKHNlbGVjdGlvbikge1xuICBjb25zdCB0aWxlczIgPSBzZWxlY3Rpb24udGlsZXM7XG4gIGNvbnN0IGRlc2lnbiA9IGRlc2lnbk9mKHNlbGVjdGlvbik7XG4gIGNvbnN0IGZpeGVkID0gW107XG4gIGlmIChkZXNpZ24uZmVlZGJhY2tJZClcbiAgICBmaXhlZC5wdXNoKE1hdGgubWF4KDEsIHRpbGVzMltkZXNpZ24uZmVlZGJhY2tJZF0gPz8gMSkpO1xuICBpZiAoZGVzaWduLmtpbmQgPT09IFwiYWlcIilcbiAgICBmaXhlZC5wdXNoKE1hdGgubWF4KDEsIHRpbGVzMltkZXNpZ24uaWRdID8/IDEpKTtcbiAgZm9yIChjb25zdCBpZCBvZiBsaW5rZWRCYXNpY3MpIHtcbiAgICBmaXhlZC5wdXNoKGhhc1RpbGUoaWQpID8gbGlua051bWJlcihnZXRUaWxlKGlkKSwgdGlsZXMyW2lkXSA/PyBnZXRUaWxlKGlkKS5pbml0aWFsKSA6IDEpO1xuICB9XG4gIGNvbnN0IGVudHJpZXMgPSBbXTtcbiAgZm9yIChjb25zdCBbaWQsIHF0eV0gb2YgT2JqZWN0LmVudHJpZXModGlsZXMyKSkge1xuICAgIGlmICghaXNDb2RlZChpZCkgfHwgIWhhc1RpbGUoaWQpKVxuICAgICAgY29udGludWU7XG4gICAgY29uc3QgaXRlbSA9IGdldFRpbGUoaWQpO1xuICAgIGVudHJpZXMucHVzaChbaXRlbS5jb2RlLCBsaW5rTnVtYmVyKGl0ZW0sIHF0eSldKTtcbiAgfVxuICByZXR1cm4gcGFja0xpbmsoe1xuICAgIG92ZXI6IHNlbGVjdGlvbi53ZWJzaXRlUGFnZXMgPiBzdGFydGVyUGFnZUNhcCxcbiAgICBkZXNpZ246IGRlc2lnbkNob2ljZXMuaW5kZXhPZihkZXNpZ24pLFxuICAgIGZpeGVkLFxuICAgIGVudHJpZXNcbiAgfSk7XG59XG5mdW5jdGlvbiBkZWNvZGVTZWxlY3Rpb24oaGFzaCkge1xuICBjb25zdCBwYWNrZWQgPSB1bnBhY2tMaW5rKGNvZGVJbihoYXNoKSwgZml4ZWRDb3VudCk7XG4gIGlmICghcGFja2VkKVxuICAgIHJldHVybiBudWxsO1xuICBjb25zdCBjaG9pY2UgPSBkZXNpZ25DaG9pY2VzW3BhY2tlZC5kZXNpZ25dO1xuICBpZiAoIWNob2ljZSlcbiAgICByZXR1cm4gbnVsbDtcbiAgY29uc3QgdGlsZXNTZWxlY3RlZCA9IHsgW2Nob2ljZS5pZF06IDEgfTtcbiAgY29uc3QgZml4ZWQgPSBbLi4ucGFja2VkLmZpeGVkXTtcbiAgaWYgKGNob2ljZS5mZWVkYmFja0lkKVxuICAgIHRpbGVzU2VsZWN0ZWRbY2hvaWNlLmZlZWRiYWNrSWRdID0gZml4ZWQuc2hpZnQoKSA/PyAxO1xuICBpZiAoY2hvaWNlLmtpbmQgPT09IFwiYWlcIilcbiAgICB0aWxlc1NlbGVjdGVkW2Nob2ljZS5pZF0gPSBmaXhlZC5zaGlmdCgpID8/IDE7XG4gIGZvciAoY29uc3QgaWQgb2YgbGlua2VkQmFzaWNzKSB7XG4gICAgY29uc3QgdmFsdWUgPSBmaXhlZC5zaGlmdCgpID8/IDE7XG4gICAgaWYgKGhhc1RpbGUoaWQpKVxuICAgICAgdGlsZXNTZWxlY3RlZFtpZF0gPSBmcm9tTGlua051bWJlcihnZXRUaWxlKGlkKSwgdmFsdWUpO1xuICB9XG4gIGZvciAoY29uc3QgW2NvZGUsIHZhbHVlXSBvZiBwYWNrZWQuZW50cmllcykge1xuICAgIGNvbnN0IGl0ZW0gPSB0aWxlQnlDb2RlKGNvZGUpO1xuICAgIGlmICghaXRlbSB8fCAhaXNDb2RlZChpdGVtLmlkKSlcbiAgICAgIGNvbnRpbnVlO1xuICAgIHRpbGVzU2VsZWN0ZWRbaXRlbS5pZF0gPSBmcm9tTGlua051bWJlcihpdGVtLCB2YWx1ZSk7XG4gIH1cbiAgcmV0dXJuIG5vcm1hbGl6ZSh7XG4gICAgc3RhcnRpbmdQb2ludDogXCJjbXMtcmVhY3RcIixcbiAgICB3ZWJzaXRlUGFnZXM6IHBhY2tlZC5vdmVyID8gc3RhcnRlclBhZ2VDYXAgKyAxIDogZGVmYXVsdFdlYnNpdGVQYWdlcyxcbiAgICB0aWxlczogdGlsZXNTZWxlY3RlZFxuICB9KTtcbn1cblxuLy8gc3JjL2NvbnRyb2xzLnRzXG52YXIgc3RvcmUgPSB7XG4gIHNlbGVjdGlvbjogc2VsZWN0aW9uRm9yU2hhcGUoXCJlc3NlbnRpYWxcIiksXG4gIG9wZW46IG5ldyBTZXQsXG4gIG9yZGVyOiBbXSxcbiAgcmV2ZWFsOiBudWxsXG59O1xuZnVuY3Rpb24gaG91cnNMYWJlbChob3Vycykge1xuICByZXR1cm4gYCR7Zm9ybWF0SG91cnMoaG91cnMpfWhgO1xufVxuZnVuY3Rpb24gbGluZUhvdXJzKHJlc3VsdCwgaWQpIHtcbiAgcmV0dXJuIHJlc3VsdC5saW5lcy5maW5kKChsaW5lKSA9PiBsaW5lLmlkID09PSBpZCk/Lm9wZW5Ib3VycyA/PyAwO1xufVxuZnVuY3Rpb24gYWRkQ3VlKHJlc3VsdCwgaWQpIHtcbiAgY29uc3QgbmV4dCA9IHF1b3RlKHNldFRpbGUocmVzdWx0LnNlbGVjdGlvbiwgaWQsIHRydWUpKTtcbiAgY29uc3QgZGVzaWduID0gbmV4dC5kZXNpZ25Ib3VycyAtIHJlc3VsdC5kZXNpZ25Ib3VycztcbiAgY29uc3QgbWFuYWdlbWVudCA9IGxpbmVIb3VycyhuZXh0LCBtYW5hZ2VtZW50TGluZUlkKSAtIGxpbmVIb3VycyhyZXN1bHQsIG1hbmFnZW1lbnRMaW5lSWQpO1xuICByZXR1cm4geyBidWlsZDogbmV4dC5ob3VycyAtIHJlc3VsdC5ob3VycyAtIGRlc2lnbiAtIG1hbmFnZW1lbnQsIGRlc2lnbiB9O1xufVxuZnVuY3Rpb24gZGVzaWduRm9yKHJlc3VsdCwgLi4uaWRzKSB7XG4gIHJldHVybiByZXN1bHQubGluZXMuZmlsdGVyKChsaW5lKSA9PiBsaW5lLmJ1Y2tldCA9PT0gXCJkZXNpZ25cIikuZmlsdGVyKChsaW5lKSA9PiBsaW5lLml0ZW0gIT09IHVuZGVmaW5lZCAmJiBpZHMuaW5jbHVkZXMobGluZS5pdGVtKSkucmVkdWNlKChzdW0sIGxpbmUpID0+IHN1bSArIGxpbmUub3BlbkhvdXJzLCAwKTtcbn1cbmZ1bmN0aW9uIHJ1bGVGb3IoaWQsIHJlc3VsdCkge1xuICBjb25zdCBydWxlID0gcGFja2FnZVJ1bGVzLmZpbmQoKGl0ZW0pID0+IGl0ZW0udGlsZUlkID09PSBpZCAmJiAhZnJvbVN0YXJ0KGl0ZW0pKTtcbiAgaWYgKCFydWxlKVxuICAgIHJldHVybjtcbiAgY29uc3QgbmFtZSA9IHBhY2thZ2VOYW1lW3J1bGUucGFja2FnZV07XG4gIGNvbnN0IG1vZGUgPSBnZXRUaWxlKGlkKS5tb2Rlcz8uW3J1bGUuYXQgLSAxXTtcbiAgaWYgKG1vZGU/LmRpc2FibGVkKVxuICAgIHJldHVybjtcbiAgY29uc3QgcmFuayA9IChzaGFwZSkgPT4gc2hhcGVDaG9pY2VzLmZpbmRJbmRleCgoaXRlbSkgPT4gaXRlbS5pZCA9PT0gc2hhcGUpO1xuICByZXR1cm4ge1xuICAgIHRleHQ6IGAke21vZGUgPyBtb2RlLmxhYmVsIDogYCR7cnVsZS5hdH0rYH0g4oaSICR7bmFtZX1gLFxuICAgIG9uOiByYW5rKHJlc3VsdC5zaGFwZSkgPCByYW5rKHJ1bGUucGFja2FnZSlcbiAgfTtcbn1cbnZhciBmaXhlZElkcyA9IFtcImhlYWRlclwiLCBcImZvb3RlclwiLCBcInNldHVwXCJdO1xuZnVuY3Rpb24gcHJvamVjdElkcygpIHtcbiAgcmV0dXJuIFtcbiAgICAuLi50aWxlcy5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0ucGxhY2UgPT09IFwiYmFzaWNzXCIgJiYgaXRlbS5idWNrZXQgPT09IFwicHJvamVjdFwiKS5tYXAoKGl0ZW0pID0+IGl0ZW0uaWQpLFxuICAgIG1hbmFnZW1lbnRMaW5lSWRcbiAgXTtcbn1cbmZ1bmN0aW9uIGZpeGVkSG91cnMocmVzdWx0KSB7XG4gIHJldHVybiBmaXhlZElkcy5yZWR1Y2UoKHN1bSwgaWQpID0+IHN1bSArIGxpbmVIb3VycyhyZXN1bHQsIGlkKSwgMCk7XG59XG52YXIgcGFydElkcyA9IFtcbiAgLi4uZGVzaWduQ2hvaWNlcy5mbGF0TWFwKChjaG9pY2UpID0+IFtcbiAgICBjaG9pY2UuaWQsXG4gICAgLi4uY2hvaWNlLmZlZWRiYWNrSWQgPyBbY2hvaWNlLmZlZWRiYWNrSWRdIDogW11cbiAgXSksXG4gIC4uLk9iamVjdC52YWx1ZXMocGFydHNPZikuZmxhdCgpLFxuICAuLi5zb3VyY2VUaWxlcygpLnNsaWNlKDEpLm1hcCgoaXRlbSkgPT4gaXRlbS5pZClcbl07XG5mdW5jdGlvbiBzaGVsZkxhbmVzKCkge1xuICBjb25zdCBvblNoZWxmID0gc2hlbGZUaWxlcygpO1xuICByZXR1cm4ge1xuICAgIGxhbmVJZHM6IG9uU2hlbGYuZmlsdGVyKGlzUmVhZHkpLm1hcCgodGlsZSkgPT4gdGlsZS5pZCksXG4gICAgYmxvY2tlZFNoZWxmSWRzOiBvblNoZWxmLmZpbHRlcigodGlsZSkgPT4gIWlzUmVhZHkodGlsZSkpLm1hcCgodGlsZSkgPT4gdGlsZS5pZClcbiAgfTtcbn1cbnZhciB7XG4gIGxhbmVJZHMsXG4gIGJsb2NrZWRTaGVsZklkc1xufSA9IHNoZWxmTGFuZXMoKTtcbmZ1bmN0aW9uIGZyb21TdGFydChydWxlKSB7XG4gIGNvbnN0IGl0ZW0gPSBnZXRUaWxlKHJ1bGUudGlsZUlkKTtcbiAgcmV0dXJuIHJ1bGUuZXhhY3QgPyBydWxlLmF0ID09PSBpdGVtLmluaXRpYWwgOiBydWxlLmF0IDw9IGl0ZW0ubWluO1xufVxuZnVuY3Rpb24gc2hlbGZHcm91cE9mKGlkKSB7XG4gIGNvbnN0IG93biA9IGlkID09PSBjYXRhbG9ndWVJZCA/IHNoZWxmU291cmNlKCk/LmlkID8/IGlkIDogaWQ7XG4gIGNvbnN0IHJ1bGUgPSBwYWNrYWdlUnVsZXMuZmluZCgoaXRlbSkgPT4gaXRlbS50aWxlSWQgPT09IG93biAmJiBmcm9tU3RhcnQoaXRlbSkpO1xuICBpZiAocnVsZT8ucGFja2FnZSA9PT0gXCJwbGF0Zm9ybVwiKVxuICAgIHJldHVybiBcIk5lZWRzIFBsYXRmb3JtXCI7XG4gIGlmIChydWxlPy5wYWNrYWdlID09PSBcImdyb3d0aFwiKVxuICAgIHJldHVybiBcIk5lZWRzIEdyb3d0aFwiO1xuICByZXR1cm4gXCJBbnkgcGFja2FnZVwiO1xufVxuZnVuY3Rpb24gcXVhbnRpdHlMYWJlbCh1bml0LCBxdHkpIHtcbiAgaWYgKHF0eSA9PT0gMSAmJiB1bml0LmVuZHNXaXRoKFwic1wiKSlcbiAgICByZXR1cm4gYDEgJHt1bml0LnNsaWNlKDAsIC0xKX1gO1xuICByZXR1cm4gYCR7cXR5fSAke3VuaXR9YDtcbn1cbmZ1bmN0aW9uIGxpbmVOYW1lKGxpbmUpIHtcbiAgY29uc3QgcGFydHMgPSBbbGluZS5sYWJlbF07XG4gIGlmIChsaW5lLm1vZGUpXG4gICAgcGFydHMucHVzaChsaW5lLm1vZGUpO1xuICBpZiAobGluZS51bml0ICYmIGxpbmUudW5pdCAhPT0gXCJob3Vyc1wiKSB7XG4gICAgY29uc3QgY291bnQgPSBxdWFudGl0eUxhYmVsKGxpbmUudW5pdCwgbGluZS5xdHkpO1xuICAgIGNvbnN0IGV4dHJhID0gbGluZS5pbmNsdWRlZCA9PT0gdW5kZWZpbmVkID8gMCA6IGxpbmUucXR5IC0gbGluZS5pbmNsdWRlZDtcbiAgICBwYXJ0cy5wdXNoKGV4dHJhID4gMCA/IGAke2NvdW50fSAoJHtsaW5lLmluY2x1ZGVkfSBpbmNsdWRlZCwgJHtleHRyYX0gZXh0cmEpYCA6IGNvdW50KTtcbiAgfVxuICByZXR1cm4gcGFydHMuam9pbihcIiDCtyBcIik7XG59XG52YXIgYnJlYWtkb3duR3JvdXBzID0gW1xuICB7IGtleTogXCJkZXNpZ25cIiwgYnVja2V0OiBcImRlc2lnblwiLCBsYWJlbDogXCJEZXNpZ25cIiwgaGVhZGluZzogXCJEZXNpZ25cIiwgdG90YWw6IFwiZGVzaWduSG91cnNcIiB9LFxuICB7XG4gICAga2V5OiBcImJ1aWxkXCIsXG4gICAgYnVja2V0OiBcImltcGxlbWVudGF0aW9uXCIsXG4gICAgbGFiZWw6IFwiQnVpbGRcIixcbiAgICBoZWFkaW5nOiBcIkJ1aWxkXCIsXG4gICAgdG90YWw6IFwiaW1wbGVtZW50YXRpb25Ib3Vyc1wiXG4gIH0sXG4gIHtcbiAgICBrZXk6IFwiY29udGVudFwiLFxuICAgIGJ1Y2tldDogXCJjb250ZW50XCIsXG4gICAgbGFiZWw6IFwiQ29udGVudFwiLFxuICAgIGhlYWRpbmc6IFwiQ29udGVudFwiLFxuICAgIHRvdGFsOiBcImNvbnRlbnRIb3Vyc1wiXG4gIH0sXG4gIHtcbiAgICBrZXk6IFwicHJvamVjdFwiLFxuICAgIGJ1Y2tldDogXCJwcm9qZWN0XCIsXG4gICAgbGFiZWw6IHByb2plY3ROYW1lLFxuICAgIGhlYWRpbmc6IHByb2plY3ROYW1lLFxuICAgIHRvdGFsOiBcInByb2plY3RIb3Vyc1wiXG4gIH1cbl07XG5mdW5jdGlvbiBncm91cFJvd3MocmVzdWx0LCBidWNrZXQpIHtcbiAgcmV0dXJuIHJlc3VsdC5saW5lcy5maWx0ZXIoKGxpbmUpID0+IGxpbmUuYnVja2V0ID09PSBidWNrZXQgJiYgKGxpbmUub3BlbkhvdXJzID4gMCB8fCBsaW5lLmluY2x1ZGVkICE9PSB1bmRlZmluZWQpKTtcbn1cbnZhciBtaW51c0hvdXJzID0gKGhvdXJzKSA9PiBg4oiSJHtob3Vyc0xhYmVsKGhvdXJzKX1gO1xuZnVuY3Rpb24gaG91cnNTdW1tYXJ5KHJlc3VsdCkge1xuICBjb25zdCBkZXNpZ24gPSBkZXNpZ25PZihyZXN1bHQuc2VsZWN0aW9uKTtcbiAgY29uc3QgZ3JvdXBzID0gW107XG4gIGZvciAoY29uc3QgZ3JvdXAgb2YgYnJlYWtkb3duR3JvdXBzKSB7XG4gICAgY29uc3Qgcm93cyA9IGdyb3VwUm93cyhyZXN1bHQsIGdyb3VwLmJ1Y2tldCk7XG4gICAgaWYgKHJvd3MubGVuZ3RoID09PSAwICYmIGdyb3VwLmtleSAhPT0gXCJkZXNpZ25cIilcbiAgICAgIGNvbnRpbnVlO1xuICAgIGxldCBsaW5lcyA9IHJvd3MubWFwKChsaW5lKSA9PiAoe1xuICAgICAgbmFtZTogbGluZU5hbWUobGluZSksXG4gICAgICBob3VyczogbGluZS5vcGVuSG91cnMgPT09IDAgJiYgbGluZS5pbmNsdWRlZCAhPT0gdW5kZWZpbmVkID8gXCJpbmNsdWRlZFwiIDogbGluZS5vcGVuSG91cnNcbiAgICB9KSk7XG4gICAgaWYgKHJvd3MubGVuZ3RoID09PSAxICYmIHJvd3NbMF0/LmxhYmVsID09PSBncm91cC5sYWJlbClcbiAgICAgIGxpbmVzID0gW107XG4gICAgaWYgKGdyb3VwLmtleSA9PT0gXCJkZXNpZ25cIiAmJiBkZXNpZ24ua2luZCA9PT0gXCJub25lXCIpIHtcbiAgICAgIGxpbmVzID0gW3sgbmFtZTogXCJQcm92aWRlZCBieSB0aGUgY2xpZW50XCIsIGhvdXJzOiBudWxsIH0sIC4uLmxpbmVzXTtcbiAgICB9XG4gICAgY29uc3QgbmFtZWQgPSAobmFtZSkgPT4gZ3JvdXAua2V5ID09PSBcImRlc2lnblwiID8gYCR7bmFtZX0gKCR7ZGVzaWduLmxhYmVsfSlgIDogbmFtZTtcbiAgICBncm91cHMucHVzaCh7XG4gICAgICBrZXk6IGdyb3VwLmtleSxcbiAgICAgIGxhYmVsOiBuYW1lZChncm91cC5sYWJlbCksXG4gICAgICBoZWFkaW5nOiBuYW1lZChncm91cC5oZWFkaW5nKSxcbiAgICAgIGhvdXJzOiByZXN1bHRbZ3JvdXAudG90YWxdLFxuICAgICAgbGluZXNcbiAgICB9KTtcbiAgfVxuICByZXR1cm4ge1xuICAgIHRpdGxlOiBgJHtyZXN1bHQubGFiZWx9IHBhY2thZ2UgwrcgQ29udGVudCBIdWIgJHtlZGl0aW9uTGFiZWxbcmVzdWx0LmVkaXRpb25dfWAsXG4gICAgZ3JvdXBzLFxuICAgIGRpc2NvdW50OiByZXN1bHQuZGlzY291bnQgPyB7XG4gICAgICBuYW1lOiBgQUkgZGVzaWduIGRpc2NvdW50IMK3ICR7Zm9ybWF0SG91cnMocmVzdWx0LmRpc2NvdW50LnBlcmNlbnQpfSVgLFxuICAgICAgaG91cnM6IHJlc3VsdC5kaXNjb3VudC5ob3Vyc1xuICAgIH0gOiBudWxsLFxuICAgIHRvdGFsOiByZXN1bHQudG90YWxIb3Vyc1xuICB9O1xufVxuXG4vLyBzcmMvaHVic3BvdC9saW5lcy50c1xudmFyIG5vRXN0aW1hdGUgPSBcInRoZSBlc3RpbWF0ZSBsaW5rIG9wZW5zIG5vIGVzdGltYXRlLiBTYXZlIHRoZSBlc3RpbWF0ZSBhZ2FpbiBmcm9tIHRoZSBlc3RpbWF0b3IuXCI7XG5mdW5jdGlvbiBzZWxlY3Rpb25PZihsaW5rKSB7XG4gIHJldHVybiBsaW5rID8gZGVjb2RlU2VsZWN0aW9uKGxpbmspIDogbnVsbDtcbn1cbmZ1bmN0aW9uIGdyb3VwTmFtZShncm91cCkge1xuICByZXR1cm4gYnJlYWtkb3duR3JvdXBzLmZpbmQoKGl0ZW0pID0+IGl0ZW0ua2V5ID09PSBncm91cC5rZXkpPy5sYWJlbCA/PyBncm91cC5sYWJlbDtcbn1cbnZhciBub3RlID0gKG5hbWUpID0+ICh7IG5hbWUsIHF1YW50aXR5OiAxLCBwcmljZTogMCwgZGlzY291bnRQZXJjZW50OiAwIH0pO1xuZnVuY3Rpb24gZ3JvdXBMaW5lcyhncm91cCwgcmF0ZSwgcGVyY2VudCkge1xuICBjb25zdCBuYW1lID0gZ3JvdXBOYW1lKGdyb3VwKTtcbiAgaWYgKGdyb3VwLmxpbmVzLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiBncm91cC5ob3VycyA+IDAgPyBbeyBuYW1lLCBxdWFudGl0eTogZ3JvdXAuaG91cnMsIHByaWNlOiByYXRlLCBkaXNjb3VudFBlcmNlbnQ6IHBlcmNlbnQgfV0gOiBbXTtcbiAgfVxuICByZXR1cm4gZ3JvdXAubGluZXMubWFwKChsaW5lKSA9PiB7XG4gICAgaWYgKGxpbmUuaG91cnMgPT09IFwiaW5jbHVkZWRcIilcbiAgICAgIHJldHVybiBub3RlKGAke25hbWV9IMK3ICR7bGluZS5uYW1lfSwgaW5jbHVkZWRgKTtcbiAgICBpZiAobGluZS5ob3VycyA9PT0gbnVsbCB8fCBsaW5lLmhvdXJzID09PSAwKVxuICAgICAgcmV0dXJuIG5vdGUoYCR7bmFtZX0gwrcgJHtsaW5lLm5hbWV9YCk7XG4gICAgcmV0dXJuIHtcbiAgICAgIG5hbWU6IGAke25hbWV9IMK3ICR7bGluZS5uYW1lfWAsXG4gICAgICBxdWFudGl0eTogbGluZS5ob3VycyxcbiAgICAgIHByaWNlOiByYXRlLFxuICAgICAgZGlzY291bnRQZXJjZW50OiBwZXJjZW50XG4gICAgfTtcbiAgfSk7XG59XG5mdW5jdGlvbiBkYXlBZnRlcih0b2RheSwgZGF5cykge1xuICBjb25zdCBlbmQgPSBuZXcgRGF0ZSh0b2RheS5nZXRUaW1lKCkgKyBkYXlzICogMjQgKiA2MCAqIDYwICogMTAwMCk7XG4gIHJldHVybiBlbmQudG9JU09TdHJpbmcoKS5zbGljZSgwLCAxMCk7XG59XG5mdW5jdGlvbiBsaW5lQ2VudHMobGluZSkge1xuICBjb25zdCBvZmYgPSBsaW5lLnF1YW50aXR5ICogKGxpbmUuZGlzY291bnRBbW91bnQgPz8gMCkgKiAxMDA7XG4gIHJldHVybiBNYXRoLnJvdW5kKGxpbmUucXVhbnRpdHkgKiBsaW5lLnByaWNlICogKDEwMCAtIGxpbmUuZGlzY291bnRQZXJjZW50KSAtIG9mZik7XG59XG5mdW5jdGlvbiBsaW5lc1RvdGFsKGxpbmVzKSB7XG4gIHJldHVybiBsaW5lcy5yZWR1Y2UoKHN1bSwgbGluZSkgPT4gc3VtICsgbGluZUNlbnRzKGxpbmUpLCAwKSAvIDEwMDtcbn1cbmZ1bmN0aW9uIG93bkxpbmVJZHMoc2F2ZWQpIHtcbiAgcmV0dXJuIG5ldyBTZXQoKHNhdmVkID8/IFwiXCIpLnNwbGl0KFwiLFwiKS5tYXAoKGlkKSA9PiBpZC50cmltKCkpLmZpbHRlcihCb29sZWFuKSk7XG59XG52YXIgbnVtYmVySW4gPSAodmFsdWUpID0+IHtcbiAgaWYgKHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgfHwgdmFsdWUudHJpbSgpID09PSBcIlwiKVxuICAgIHJldHVybiBudWxsO1xuICBjb25zdCBwYXJzZWQgPSBOdW1iZXIodmFsdWUpO1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHBhcnNlZCkgPyBwYXJzZWQgOiBudWxsO1xufTtcbmZ1bmN0aW9uIGFkZGVkTGluZXMoZGVhbExpbmVzLCBvd25JZHMpIHtcbiAgY29uc3Qgb3duID0gb3duTGluZUlkcyhvd25JZHMpO1xuICBjb25zdCBwbGFjZSA9IChsaW5lKSA9PiBudW1iZXJJbihsaW5lLnByb3BlcnRpZXNbaHVic3BvdFByb3BzLnBvc2l0aW9uXSkgPz8gTnVtYmVyLk1BWF9TQUZFX0lOVEVHRVI7XG4gIHJldHVybiBkZWFsTGluZXMuZmlsdGVyKChsaW5lKSA9PiAhb3duLmhhcyhsaW5lLmlkKSkuc29ydCgoYSwgYikgPT4gcGxhY2UoYSkgLSBwbGFjZShiKSB8fCBOdW1iZXIoYS5pZCkgLSBOdW1iZXIoYi5pZCkpO1xufVxuZnVuY3Rpb24gYWRkZWRMaW5lKGxpbmUpIHtcbiAgY29uc3QgdmFsdWUgPSAobmFtZSkgPT4gbnVtYmVySW4obGluZS5wcm9wZXJ0aWVzW25hbWVdKSA/PyAwO1xuICByZXR1cm4ge1xuICAgIGlkOiBsaW5lLmlkLFxuICAgIG5hbWU6IGxpbmUucHJvcGVydGllc1todWJzcG90UHJvcHMubGluZU5hbWVdIHx8IFwiTGluZSBpdGVtXCIsXG4gICAgcXVhbnRpdHk6IHZhbHVlKGh1YnNwb3RQcm9wcy5xdWFudGl0eSksXG4gICAgcHJpY2U6IHZhbHVlKGh1YnNwb3RQcm9wcy5wcmljZSksXG4gICAgZGlzY291bnRQZXJjZW50OiB2YWx1ZShodWJzcG90UHJvcHMuZGlzY291bnRQZXJjZW50KSxcbiAgICBkaXNjb3VudEFtb3VudDogdmFsdWUoaHVic3BvdFByb3BzLmRpc2NvdW50QW1vdW50KVxuICB9O1xufVxuZnVuY3Rpb24gZXN0aW1hdGVMaW5lcyhpbnB1dCkge1xuICBjb25zdCBzZWxlY3Rpb24gPSBzZWxlY3Rpb25PZihpbnB1dC5saW5rKTtcbiAgaWYgKCFzZWxlY3Rpb24pXG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBwcm9ibGVtOiBub0VzdGltYXRlIH07XG4gIGlmIChpbnB1dC5yYXRlID09PSBudWxsIHx8ICFOdW1iZXIuaXNGaW5pdGUoaW5wdXQucmF0ZSkpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHByb2JsZW06IFwiSG91cmx5IHJhdGUgaXMgZW1wdHkuXCIgfTtcbiAgfVxuICBpZiAoaW5wdXQucmF0ZSA8PSAwKVxuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcHJvYmxlbTogXCJIb3VybHkgcmF0ZSBtdXN0IGJlIGFib3ZlIDAuXCIgfTtcbiAgY29uc3QgcmVzdWx0ID0gcXVvdGUoc2VsZWN0aW9uKTtcbiAgY29uc3QgYWlQZXJjZW50ID0gcmVzdWx0LmRpc2NvdW50Py5wZXJjZW50ID8/IDA7XG4gIGNvbnN0IGV4dHJhUGVyY2VudCA9IGlucHV0LmV4dHJhUGVyY2VudCA/PyAwO1xuICBpZiAoIU51bWJlci5pc0Zpbml0ZShleHRyYVBlcmNlbnQpIHx8IGV4dHJhUGVyY2VudCA8IDAgfHwgYWlQZXJjZW50ICsgZXh0cmFQZXJjZW50ID4gMTAwKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiBmYWxzZSxcbiAgICAgIHByb2JsZW06IGBFeHRyYSBkaXNjb3VudCAlIG11c3QgYmUgZnJvbSAwIHRvICR7MTAwIC0gYWlQZXJjZW50fS5gXG4gICAgfTtcbiAgfVxuICBjb25zdCBwZXJjZW50ID0gYWlQZXJjZW50ICsgZXh0cmFQZXJjZW50O1xuICBjb25zdCBzdW1tYXJ5ID0gaG91cnNTdW1tYXJ5KHJlc3VsdCk7XG4gIGNvbnN0IGxpbmVzID0gc3VtbWFyeS5ncm91cHMuZmxhdE1hcCgoZ3JvdXApID0+IGdyb3VwTGluZXMoZ3JvdXAsIGlucHV0LnJhdGUgPz8gMCwgcGVyY2VudCkpO1xuICBjb25zdCBkaXNjb3VudCA9IGRpc2NvdW50Tm90ZShhaVBlcmNlbnQsIGV4dHJhUGVyY2VudCk7XG4gIGNvbnN0IGVkaXRpb25Ob3RlcyA9IFtcbiAgICBub3RlKGVkaXRpb25Ob3RlKGBDb250ZW50IEh1YiAke2VkaXRpb25MYWJlbFtyZXN1bHQuZWRpdGlvbl19YCkpLFxuICAgIC4uLnJlc3VsdC5odWJzLm1hcCgoaHViKSA9PiBub3RlKGVkaXRpb25Ob3RlKGh1Yi50aXRsZSkpKVxuICBdO1xuICByZXR1cm4ge1xuICAgIG9rOiB0cnVlLFxuICAgIHNlbGVjdGlvbjogcmVzdWx0LnNlbGVjdGlvbixcbiAgICByZXN1bHQsXG4gICAgY29kZTogZW5jb2RlU2VsZWN0aW9uKHJlc3VsdC5zZWxlY3Rpb24pLFxuICAgIHRpdGxlOiBgJHtpbnB1dC5kZWFsTmFtZS50cmltKCkgfHwgXCJXZWJzaXRlXCJ9IMK3ICR7cmVzdWx0LmxhYmVsfSBwYWNrYWdlYCxcbiAgICBlbmREYXRlOiBkYXlBZnRlcihpbnB1dC50b2RheSwgcXVvdGVEYXlzKSxcbiAgICBob3VyczogcmVzdWx0LnRvdGFsSG91cnMsXG4gICAgcGFja2FnZUxhYmVsOiByZXN1bHQubGFiZWwsXG4gICAgYWlQZXJjZW50LFxuICAgIGV4dHJhUGVyY2VudCxcbiAgICBsaW5lcyxcbiAgICBkaXNjb3VudE5vdGU6IGRpc2NvdW50ID8gbm90ZShkaXNjb3VudCkgOiBudWxsLFxuICAgIGVkaXRpb25Ob3RlcyxcbiAgICB0b3RhbDogbGluZXNUb3RhbChsaW5lcylcbiAgfTtcbn1cblxuLy8gc3JjL2h1YnNwb3Qvdmlldy50c1xuZnVuY3Rpb24gY29kZUZyb21MaW5rKGxpbmspIHtcbiAgY29uc3Qgc2VsZWN0aW9uID0gKGxpbmsgPyBkZWNvZGVTZWxlY3Rpb24obGluaykgOiBudWxsKSA/PyBzZWxlY3Rpb25Gb3JTaGFwZShcImVzc2VudGlhbFwiKTtcbiAgcmV0dXJuIGVuY29kZVNlbGVjdGlvbihxdW90ZShzZWxlY3Rpb24pLnNlbGVjdGlvbik7XG59XG52YXIgbGlua0ZvciA9IChjb2RlKSA9PiBgJHtzaXRlVXJsfSMke2NvZGV9YDtcbmZ1bmN0aW9uIHNlbGVjdGlvbk9mMihjb2RlKSB7XG4gIHJldHVybiBkZWNvZGVTZWxlY3Rpb24oY29kZSkgPz8gc2VsZWN0aW9uRm9yU2hhcGUoXCJlc3NlbnRpYWxcIik7XG59XG5mdW5jdGlvbiBhcHBseUFjdGlvbihjb2RlLCBhY3Rpb24pIHtcbiAgY29uc3Qgc2VsZWN0aW9uID0gc2VsZWN0aW9uT2YyKGNvZGUpO1xuICBjb25zdCBuZXh0ID0gbmV4dFNlbGVjdGlvbihzZWxlY3Rpb24sIGFjdGlvbik7XG4gIHJldHVybiBlbmNvZGVTZWxlY3Rpb24ocXVvdGUobmV4dCkuc2VsZWN0aW9uKTtcbn1cbmZ1bmN0aW9uIG5leHRTZWxlY3Rpb24oc2VsZWN0aW9uLCBhY3Rpb24pIHtcbiAgc3dpdGNoIChhY3Rpb24udHlwZSkge1xuICAgIGNhc2UgXCJ0b2dnbGVcIjpcbiAgICAgIHJldHVybiBzZXRUaWxlKHNlbGVjdGlvbiwgYWN0aW9uLmlkID09PSBjYXRhbG9ndWVJZCA/IGNhdGFsb2d1ZUlkIDogYWN0aW9uLmlkLCBhY3Rpb24ub24pO1xuICAgIGNhc2UgXCJudW1iZXJcIjpcbiAgICAgIHJldHVybiBOdW1iZXIuaXNGaW5pdGUoYWN0aW9uLnZhbHVlKSA/IHNldFF1YW50aXR5KHNlbGVjdGlvbiwgYWN0aW9uLmlkLCBNYXRoLnJvdW5kKGFjdGlvbi52YWx1ZSkpIDogc2VsZWN0aW9uO1xuICAgIGNhc2UgXCJjaG9vc2VcIjpcbiAgICAgIGlmIChhY3Rpb24uaWQgPT09IFwiZGVzaWduXCIpXG4gICAgICAgIHJldHVybiB3aXRoRGVzaWduKHNlbGVjdGlvbiwgYWN0aW9uLnZhbHVlKTtcbiAgICAgIGlmIChhY3Rpb24uaWQgPT09IFwicGFnZXNcIikge1xuICAgICAgICByZXR1cm4gc2V0V2Vic2l0ZVBhZ2VzKHNlbGVjdGlvbiwgYWN0aW9uLnZhbHVlID09PSBcIm92ZXJcIiA/IHN0YXJ0ZXJQYWdlQ2FwICsgMSA6IGRlZmF1bHRXZWJzaXRlUGFnZXMpO1xuICAgICAgfVxuICAgICAgaWYgKGFjdGlvbi5pZCA9PT0gXCJzb3VyY2VcIilcbiAgICAgICAgcmV0dXJuIHNldFNvdXJjZShzZWxlY3Rpb24sIGFjdGlvbi52YWx1ZSk7XG4gICAgICByZXR1cm4gc2V0UXVhbnRpdHkoc2VsZWN0aW9uLCBhY3Rpb24uaWQsIE51bWJlcihhY3Rpb24udmFsdWUpKTtcbiAgfVxufVxudmFyIG5vSG91cnMgPSAoKSA9PiAoeyBkZXNpZ246IDAsIGJ1aWxkOiAwLCBjb250ZW50OiAwLCBwcm9qZWN0OiAwIH0pO1xuZnVuY3Rpb24gc3BsaXRPZihyZXN1bHQsIC4uLmlkcykge1xuICBjb25zdCBzcGxpdCA9IG5vSG91cnMoKTtcbiAgc3BsaXQuZGVzaWduID0gZGVzaWduRm9yKHJlc3VsdCwgLi4uaWRzKTtcbiAgZm9yIChjb25zdCBsaW5lIG9mIHJlc3VsdC5saW5lcykge1xuICAgIGlmICghaWRzLmluY2x1ZGVzKGxpbmUuaWQpKVxuICAgICAgY29udGludWU7XG4gICAgaWYgKGxpbmUuYnVja2V0ID09PSBcImltcGxlbWVudGF0aW9uXCIpXG4gICAgICBzcGxpdC5idWlsZCArPSBsaW5lLm9wZW5Ib3VycztcbiAgICBlbHNlIGlmIChsaW5lLmJ1Y2tldCA9PT0gXCJjb250ZW50XCIpXG4gICAgICBzcGxpdC5jb250ZW50ICs9IGxpbmUub3BlbkhvdXJzO1xuICAgIGVsc2UgaWYgKGxpbmUuYnVja2V0ID09PSBcInByb2plY3RcIilcbiAgICAgIHNwbGl0LnByb2plY3QgKz0gbGluZS5vcGVuSG91cnM7XG4gIH1cbiAgcmV0dXJuIHNwbGl0O1xufVxudmFyIHRvdGFsID0gKHNwbGl0KSA9PiBzcGxpdC5kZXNpZ24gKyBzcGxpdC5idWlsZCArIHNwbGl0LmNvbnRlbnQgKyBzcGxpdC5wcm9qZWN0O1xudmFyIHJvd0xhYmVsID0gKHRpbGUpID0+IHRpbGUuaWQgPT09IFwiYmxvZy1zZXR1cHNcIiA/IHBsYWNlTmFtZS5ibG9nIDogdGlsZS5pZCA9PT0gY2F0YWxvZ3VlSWQgPyBwbGFjZU5hbWUuY2F0YWxvZ3VlIDogdGlsZS5sYWJlbDtcbnZhciBvcHRpb25MYWJlbCA9IChtb2RlKSA9PiBtb2RlLmdyb3VwID8gYCR7bW9kZS5ncm91cH06ICR7bW9kZS5sYWJlbH1gIDogbW9kZS5sYWJlbDtcbmZ1bmN0aW9uIHRhZ3MocmVzdWx0LCB0aWxlLCBxdHkpIHtcbiAgY29uc3Qgb3V0ID0gW107XG4gIGNvbnN0IHRpZXIgPSB0aWVyTWFyayh0aWxlLCBxdHkgPz8gdGlsZS5pbml0aWFsKTtcbiAgaWYgKHRpZXIpXG4gICAgb3V0LnB1c2godGllcik7XG4gIGlmICh0aWxlLmJhZGdlID09PSBcInBsYW5uZWRcIiB8fCB0aWxlLmRpc2FibGVkKVxuICAgIG91dC5wdXNoKFwiSW4gZGV2ZWxvcG1lbnRcIik7XG4gIGVsc2UgaWYgKHRpbGUuYmFkZ2UgPT09IFwibmV3XCIpXG4gICAgb3V0LnB1c2goXCJOZXdcIik7XG4gIGNvbnN0IHJ1bGUgPSBydWxlRm9yKHRpbGUuaWQsIHJlc3VsdCk7XG4gIGlmIChydWxlPy5vbilcbiAgICBvdXQucHVzaChydWxlLnRleHQpO1xuICByZXR1cm4gb3V0O1xufVxuZnVuY3Rpb24gbm90ZUZvcihyZXN1bHQsIHRpbGUsIHF0eSkge1xuICBjb25zdCBjaG9pY2UgPSBjaG9pY2VPZihyZXN1bHQuc2VsZWN0aW9uKTtcbiAgaWYgKHRpbGUubW9kZXMgJiYgcXR5ICE9PSB1bmRlZmluZWQpXG4gICAgcmV0dXJuIG9wdGlvbk5vdGVzKHRpbGUsIGNob2ljZSlbcXR5IC0gMV0gPz8gXCJcIjtcbiAgcmV0dXJuIHRpbGVOb3RlKHRpbGUsIGNob2ljZSk7XG59XG5mdW5jdGlvbiBjb250cm9sc0ZvcihyZXN1bHQsIHRpbGUsIHF0eSkge1xuICBjb25zdCB0aWxlcyA9IHJlc3VsdC5zZWxlY3Rpb24udGlsZXM7XG4gIGNvbnN0IG91dCA9IFtdO1xuICBpZiAodGlsZS5tb2RlcyAmJiB0aWxlLm1vZGVzLmxlbmd0aCA+IDApIHtcbiAgICBvdXQucHVzaCh7XG4gICAgICBraW5kOiBcImNob2ljZVwiLFxuICAgICAgaWQ6IHRpbGUuaWQsXG4gICAgICBsYWJlbDogdGlsZS5sYWJlbCxcbiAgICAgIHZhbHVlOiBTdHJpbmcocXR5KSxcbiAgICAgIG9wdGlvbnM6IHRpbGUubW9kZXMubWFwKChtb2RlLCBpbmRleCkgPT4gKHtcbiAgICAgICAgdmFsdWU6IFN0cmluZyhpbmRleCArIDEpLFxuICAgICAgICBsYWJlbDogb3B0aW9uTGFiZWwobW9kZSksXG4gICAgICAgIC4uLm1vZGUuZGlzYWJsZWQgPyB7IGRpc2FibGVkOiB0cnVlIH0gOiB7fVxuICAgICAgfSkpXG4gICAgfSk7XG4gIH0gZWxzZSBpZiAodGlsZS5ob3VySW5wdXQpIHtcbiAgICBjb25zdCBkZXNpZ24gPSB0aWxlLmRlc2lnbklucHV0O1xuICAgIG91dC5wdXNoKHtcbiAgICAgIGtpbmQ6IFwiaG91cnNcIixcbiAgICAgIGlkOiB0aWxlLmlkLFxuICAgICAgbGFiZWw6IGRlc2lnbiA/IFwiQnVpbGQgaG91cnNcIiA6IFwiSG91cnNcIixcbiAgICAgIHZhbHVlOiBxdHksXG4gICAgICBtYXg6IHRpbGUubWF4LFxuICAgICAgbWlzc2luZzogIXF0eSAmJiAhKGRlc2lnbiAmJiB0aWxlc1tkZXNpZ25dKVxuICAgIH0pO1xuICAgIGlmIChkZXNpZ24pIHtcbiAgICAgIG91dC5wdXNoKHtcbiAgICAgICAga2luZDogXCJob3Vyc1wiLFxuICAgICAgICBpZDogZGVzaWduLFxuICAgICAgICBsYWJlbDogXCJEZXNpZ24gaG91cnNcIixcbiAgICAgICAgdmFsdWU6IHRpbGVzW2Rlc2lnbl0gPz8gMCxcbiAgICAgICAgbWF4OiBnZXRUaWxlKGRlc2lnbikubWF4LFxuICAgICAgICBtaXNzaW5nOiBmYWxzZVxuICAgICAgfSk7XG4gICAgfVxuICB9IGVsc2UgaWYgKHRpbGUudW5pdCAmJiB0aWxlLm1heCA+IHRpbGUubWluKSB7XG4gICAgb3V0LnB1c2goe1xuICAgICAga2luZDogXCJzdGVwcGVyXCIsXG4gICAgICBpZDogdGlsZS5pZCxcbiAgICAgIGxhYmVsOiB0aWxlLmxhYmVsLFxuICAgICAgdmFsdWU6IHF0eSxcbiAgICAgIG1pbjogdGlsZS5taW4sXG4gICAgICBtYXg6IHRpbGUubWF4LFxuICAgICAgc3RlcDogdGlsZS5zdGVwLFxuICAgICAgdW5pdDogdGlsZS51bml0LFxuICAgICAgLi4udGlsZS5pbmNsdWRlZEluQmFzZSA+IDAgPyB7IGluY2x1ZGVkOiB0aWxlLmluY2x1ZGVkSW5CYXNlIH0gOiB7fVxuICAgIH0pO1xuICB9XG4gIGlmICh0aWxlLmNvdW50ZWRCeSkge1xuICAgIGNvbnN0IG93bmVyID0gT2JqZWN0LmVudHJpZXMocGFydHNPZikuZmluZCgoWywgcGFydHNdKSA9PiBwYXJ0cy5pbmNsdWRlcyh0aWxlLmlkKSk/LlswXTtcbiAgICBjb25zdCBibG9ncyA9IG93bmVyID8gdGlsZXNbb3duZXJdID8/IDAgOiAwO1xuICAgIGlmIChibG9ncyA+IDEpIHtcbiAgICAgIGNvbnN0IGNvdW50ZXIgPSBnZXRUaWxlKHRpbGUuY291bnRlZEJ5KTtcbiAgICAgIG91dC5wdXNoKHtcbiAgICAgICAga2luZDogXCJzdGVwcGVyXCIsXG4gICAgICAgIGlkOiBjb3VudGVyLmlkLFxuICAgICAgICBsYWJlbDogYCR7dGlsZS5sYWJlbH06IGhvdyBtYW55YCxcbiAgICAgICAgdmFsdWU6IHRpbGVzW2NvdW50ZXIuaWRdID8/IDEsXG4gICAgICAgIG1pbjogMSxcbiAgICAgICAgbWF4OiBibG9ncyxcbiAgICAgICAgc3RlcDogMSxcbiAgICAgICAgdW5pdDogY291bnRlci51bml0ID8/IFwiXCJcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuICByZXR1cm4gb3V0O1xufVxuZnVuY3Rpb24gdGlsZVJvdyhyZXN1bHQsIHRpbGUpIHtcbiAgY29uc3QgdGlsZXMgPSByZXN1bHQuc2VsZWN0aW9uLnRpbGVzO1xuICBjb25zdCBxdHkgPSB0aWxlc1t0aWxlLmlkXTtcbiAgY29uc3Qgb24gPSBxdHkgIT09IHVuZGVmaW5lZDtcbiAgY29uc3Qgb3duZXIgPSBPYmplY3QuZW50cmllcyhwYXJ0c09mKS5maW5kKChbLCBwYXJ0c10pID0+IHBhcnRzLmluY2x1ZGVzKHRpbGUuaWQpKT8uWzBdO1xuICBjb25zdCByZXF1aXJlZCA9IG93bmVyICE9PSB1bmRlZmluZWQgJiYgcmVxdWlyZWRQYXJ0c09mKG93bmVyKS5pbmNsdWRlcyh0aWxlLmlkKTtcbiAgY29uc3QgcGFydHMgPSAocGFydHNPZlt0aWxlLmlkXSA/PyBbXSkuZmlsdGVyKChpZCkgPT4gaWQgIT09IFwiY2F0YWxvZ3VlLWN1c3RvbVwiKS5tYXAoKGlkKSA9PiB0aWxlUm93KHJlc3VsdCwgZ2V0VGlsZShpZCkpKTtcbiAgY29uc3QgaWRzID0gW3RpbGUuaWQsIC4uLnBhcnRzT2ZbdGlsZS5pZF0gPz8gW11dLmZsYXRNYXAoKGlkKSA9PiB7XG4gICAgY29uc3QgY291bnRlciA9IGdldFRpbGUoaWQpLmNvdW50ZWRCeTtcbiAgICByZXR1cm4gY291bnRlciA/IFtpZCwgY291bnRlcl0gOiBbaWRdO1xuICB9KTtcbiAgY29uc3Qgc3BsaXQgPSBvbiA/IHNwbGl0T2YocmVzdWx0LCAuLi5pZHMpIDogbm9Ib3VycygpO1xuICByZXR1cm4ge1xuICAgIGlkOiB0aWxlLmlkLFxuICAgIGxhYmVsOiByb3dMYWJlbCh0aWxlKSxcbiAgICBub3RlOiBub3RlRm9yKHJlc3VsdCwgdGlsZSwgcXR5KSxcbiAgICBob3VyczogdG90YWwoc3BsaXQpLFxuICAgIHNwbGl0LFxuICAgIGtpbmQ6IHRpbGUuYnVja2V0ID09PSBcImltcGxlbWVudGF0aW9uXCIgPyBcImJ1aWxkXCIgOiB0aWxlLmJ1Y2tldCxcbiAgICBvbixcbiAgICBzd2l0Y2hhYmxlOiAhaXNBbHdheXNPbih0aWxlLmlkKSAmJiAhcmVxdWlyZWQsXG4gICAgZGlzYWJsZWQ6ICEhdGlsZS5kaXNhYmxlZCB8fCBpc0Jsb2NrZWQodGlsZXMsIHRpbGUuaWQpLFxuICAgIHRhZ3M6IHRhZ3MocmVzdWx0LCB0aWxlLCBxdHkpLFxuICAgIGNvbnRyb2xzOiBvbiA/IGNvbnRyb2xzRm9yKHJlc3VsdCwgdGlsZSwgcXR5KSA6IFtdLFxuICAgIHBhcnRzOiBvbiA/IHBhcnRzLm1hcCgocGFydCkgPT4gY3VlZChyZXN1bHQsIHBhcnQpKSA6IHBhcnRzLFxuICAgIGFkZDogbnVsbFxuICB9O1xufVxuZnVuY3Rpb24gY2F0YWxvZ3VlUm93KHJlc3VsdCkge1xuICBjb25zdCB0aWxlcyA9IHJlc3VsdC5zZWxlY3Rpb24udGlsZXM7XG4gIGNvbnN0IHNvdXJjZSA9IHNvdXJjZUluKHRpbGVzKTtcbiAgY29uc3Qgc291cmNlcyA9IGNhdGFsb2d1ZVNvdXJjZXMoKTtcbiAgY29uc3QgdGlsZSA9IGdldFRpbGUoc291cmNlID8/IGNhdGFsb2d1ZUlkKTtcbiAgY29uc3QgcXR5ID0gc291cmNlID8gdGlsZXNbc291cmNlXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgY29udHJvbHMgPSBbXTtcbiAgaWYgKHNvdXJjZSAmJiBzb3VyY2VzLmxlbmd0aCA+IDEpIHtcbiAgICBjb250cm9scy5wdXNoKHtcbiAgICAgIGtpbmQ6IFwiY2hvaWNlXCIsXG4gICAgICBpZDogXCJzb3VyY2VcIixcbiAgICAgIGxhYmVsOiBcIlNvdXJjZVwiLFxuICAgICAgdmFsdWU6IHNvdXJjZSxcbiAgICAgIG9wdGlvbnM6IHNvdXJjZXMubWFwKChpdGVtKSA9PiAoe1xuICAgICAgICB2YWx1ZTogaXRlbS5pZCxcbiAgICAgICAgbGFiZWw6IGl0ZW0uc291cmNlID8/IGl0ZW0ubGFiZWwsXG4gICAgICAgIC4uLml0ZW0uZGlzYWJsZWQgPyB7IGRpc2FibGVkOiB0cnVlIH0gOiB7fVxuICAgICAgfSkpXG4gICAgfSk7XG4gIH1cbiAgaWYgKHNvdXJjZSAmJiBxdHkgIT09IHVuZGVmaW5lZCkge1xuICAgIGNvbnRyb2xzLnB1c2goLi4uY29udHJvbHNGb3IocmVzdWx0LCB0aWxlLCBxdHkpLm1hcCgoY29udHJvbCkgPT4gY29udHJvbC5raW5kID09PSBcImNob2ljZVwiID8geyAuLi5jb250cm9sLCBsYWJlbDogXCJDb21wbGV4aXR5XCIgfSA6IGNvbnRyb2wpKTtcbiAgfVxuICBpZiAodGlsZXNbXCJjYXRhbG9ndWUtY3VzdG9tXCJdICE9PSB1bmRlZmluZWQpIHtcbiAgICBjb250cm9scy5wdXNoKC4uLmNvbnRyb2xzRm9yKHJlc3VsdCwgZ2V0VGlsZShcImNhdGFsb2d1ZS1jdXN0b21cIiksIHRpbGVzW1wiY2F0YWxvZ3VlLWN1c3RvbVwiXSkpO1xuICB9XG4gIGNvbnN0IHBhcnRzID0gKHBhcnRzT2ZbY2F0YWxvZ3VlSWRdID8/IFtdKS5maWx0ZXIoKGlkKSA9PiBpZCAhPT0gXCJjYXRhbG9ndWUtY3VzdG9tXCIpLm1hcCgoaWQpID0+IHRpbGVSb3cocmVzdWx0LCBnZXRUaWxlKGlkKSkpO1xuICBjb25zdCBzcGxpdCA9IHNvdXJjZSA/IHNwbGl0T2YocmVzdWx0LCBzb3VyY2UsIFwiY2F0YWxvZ3VlLWN1c3RvbVwiLCAuLi5wYXJ0c09mW2NhdGFsb2d1ZUlkXSA/PyBbXSkgOiBub0hvdXJzKCk7XG4gIHJldHVybiB7XG4gICAgaWQ6IGNhdGFsb2d1ZUlkLFxuICAgIGxhYmVsOiBwbGFjZU5hbWUuY2F0YWxvZ3VlLFxuICAgIG5vdGU6IG5vdGVGb3IocmVzdWx0LCB0aWxlLCBxdHkpLFxuICAgIGhvdXJzOiB0b3RhbChzcGxpdCksXG4gICAgc3BsaXQsXG4gICAga2luZDogXCJidWlsZFwiLFxuICAgIG9uOiBzb3VyY2UgIT09IHVuZGVmaW5lZCxcbiAgICBzd2l0Y2hhYmxlOiB0cnVlLFxuICAgIGRpc2FibGVkOiAhc291cmNlcy5zb21lKChpdGVtKSA9PiAhaXRlbS5kaXNhYmxlZCksXG4gICAgdGFnczogdGFncyhyZXN1bHQsIHRpbGUsIHF0eSksXG4gICAgY29udHJvbHMsXG4gICAgcGFydHM6IHNvdXJjZSA/IHBhcnRzLm1hcCgocGFydCkgPT4gY3VlZChyZXN1bHQsIHBhcnQpKSA6IFtdLFxuICAgIGFkZDogbnVsbFxuICB9O1xufVxuZnVuY3Rpb24gY3VlZChyZXN1bHQsIHBhcnQpIHtcbiAgaWYgKHBhcnQub24gfHwgIXBhcnQuc3dpdGNoYWJsZSB8fCBwYXJ0LmRpc2FibGVkIHx8IGdldFRpbGUocGFydC5pZCkuaG91cklucHV0KVxuICAgIHJldHVybiBwYXJ0O1xuICByZXR1cm4geyAuLi5wYXJ0LCBhZGQ6IGFkZEN1ZShyZXN1bHQsIHBhcnQuaWQpIH07XG59XG5mdW5jdGlvbiBkZXNpZ25QYXJ0KHJlc3VsdCkge1xuICBjb25zdCB0aWxlcyA9IHJlc3VsdC5zZWxlY3Rpb24udGlsZXM7XG4gIGNvbnN0IGNob3NlbiA9IGRlc2lnbk9mKHJlc3VsdC5zZWxlY3Rpb24pO1xuICBjb25zdCBvcHRpb25zID0gZGVzaWduQ2hvaWNlcy5tYXAoKGNob2ljZSkgPT4gKHtcbiAgICB2YWx1ZTogY2hvaWNlLmlkLFxuICAgIGxhYmVsOiBjaG9pY2UubGFiZWxcbiAgfSkpO1xuICBjb25zdCBleHRyYSA9ICh0aWxlLCBsYWJlbCwgbGluZUlkLCBub3RlKSA9PiB7XG4gICAgY29uc3Qgcm93ID0gdGlsZVJvdyhyZXN1bHQsIHRpbGUpO1xuICAgIGNvbnN0IHNwbGl0ID0geyAuLi5ub0hvdXJzKCksIGRlc2lnbjogbGluZUhvdXJzKHJlc3VsdCwgbGluZUlkKSB9O1xuICAgIHJldHVybiB7XG4gICAgICAuLi5yb3csXG4gICAgICBsYWJlbCxcbiAgICAgIG5vdGUsXG4gICAgICBob3Vyczogc3BsaXQuZGVzaWduLFxuICAgICAgc3BsaXQsXG4gICAgICBraW5kOiBcImRlc2lnblwiLFxuICAgICAgc3dpdGNoYWJsZTogZmFsc2UsXG4gICAgICBjb250cm9sczogcm93LmNvbnRyb2xzLm1hcCgoY29udHJvbCkgPT4gY29udHJvbC5raW5kID09PSBcInN0ZXBwZXJcIiA/IHsgLi4uY29udHJvbCwgbGFiZWwsIGZyb206IHRpbGUuaW5jbHVkZWRJbkJhc2UgfSA6IGNvbnRyb2wpXG4gICAgfTtcbiAgfTtcbiAgY29uc3Qgcm93cyA9IFtdO1xuICBpZiAoY2hvc2VuLmZlZWRiYWNrSWQgJiYgdGlsZXNbY2hvc2VuLmZlZWRiYWNrSWRdICE9PSB1bmRlZmluZWQpIHtcbiAgICBjb25zdCBmZWVkYmFjayA9IGdldFRpbGUoY2hvc2VuLmZlZWRiYWNrSWQpO1xuICAgIHJvd3MucHVzaChleHRyYShmZWVkYmFjaywgXCJFeHRyYSBmZWVkYmFja1wiLCBjaG9zZW4uZmVlZGJhY2tJZCwgbm90ZUZvcihyZXN1bHQsIGZlZWRiYWNrLCB1bmRlZmluZWQpKSk7XG4gIH1cbiAgaWYgKGNob3Nlbi5raW5kID09PSBcImFpXCIpIHtcbiAgICBjb25zdCB2YXJpYW50cyA9IGdldFRpbGUoY2hvc2VuLmlkKTtcbiAgICByb3dzLnB1c2goZXh0cmEodmFyaWFudHMsIFwiRXh0cmEgdmFyaWFudHNcIiwgbWFkZUxpbmVJZHMudmFyaWFudHMsIGAke3ZhcmlhbnRzLmluY2x1ZGVkSW5CYXNlfSBpbmNsdWRlZCwgdGhlbiAke2hvdXJzTGFiZWwoYWlWYXJpYW50Q29zdChyZXN1bHQpKX0gZWFjaGApKTtcbiAgfVxuICBjb25zdCB0b3RhbHMgPSBPYmplY3QuZnJvbUVudHJpZXMoZGVzaWduQ2hvaWNlcy5tYXAoKGNob2ljZSkgPT4gW1xuICAgIGNob2ljZS5pZCxcbiAgICBjaG9pY2UuaWQgPT09IGNob3Nlbi5pZCA/IHJlc3VsdC50b3RhbEhvdXJzIDogcXVvdGUod2l0aERlc2lnbihyZXN1bHQuc2VsZWN0aW9uLCBjaG9pY2UuaWQpKS50b3RhbEhvdXJzXG4gIF0pKTtcbiAgcmV0dXJuIHtcbiAgICBjaG9pY2U6IHsga2luZDogXCJjaG9pY2VcIiwgaWQ6IFwiZGVzaWduXCIsIGxhYmVsOiBcIkRlc2lnblwiLCB2YWx1ZTogY2hvc2VuLmlkLCBvcHRpb25zIH0sXG4gICAgdG90YWxzLFxuICAgIG5vdGU6IGNob3Nlbi5ub3RlLFxuICAgIGV4dHJhOiByb3dzLnJlZHVjZSgoc3VtLCByb3cpID0+IHN1bSArIHJvdy5zcGxpdC5kZXNpZ24sIDApLFxuICAgIHJvd3NcbiAgfTtcbn1cbmZ1bmN0aW9uIHBhZ2VzUm93KHJlc3VsdCkge1xuICBjb25zdCBvdmVyID0gcmVzdWx0LnNlbGVjdGlvbi53ZWJzaXRlUGFnZXMgPiBzdGFydGVyUGFnZUNhcDtcbiAgY29uc3QgdGllciA9IHBhZ2VFZGl0aW9uKHJlc3VsdC5zZWxlY3Rpb24ud2Vic2l0ZVBhZ2VzKTtcbiAgcmV0dXJuIHtcbiAgICBpZDogXCJwYWdlc1wiLFxuICAgIGxhYmVsOiBcIldlYnNpdGUgcGFnZXNcIixcbiAgICBub3RlOiBgQWRkcyBubyBob3Vycy4gJHtzdGFydGVyUGFnZUNhcH0rIG5lZWRzIFByb2Zlc3Npb25hbGAsXG4gICAgaG91cnM6IDAsXG4gICAgc3BsaXQ6IG5vSG91cnMoKSxcbiAgICBraW5kOiBcIm5vbmVcIixcbiAgICBvbjogdHJ1ZSxcbiAgICBzd2l0Y2hhYmxlOiBmYWxzZSxcbiAgICBkaXNhYmxlZDogZmFsc2UsXG4gICAgdGFnczogdGllciA/IFt0aWVyLmVkaXRpb24gPT09IFwiZW50ZXJwcmlzZVwiID8gXCJFbnRcIiA6IFwiUHJvXCJdIDogW10sXG4gICAgY29udHJvbHM6IFtcbiAgICAgIHtcbiAgICAgICAga2luZDogXCJjaG9pY2VcIixcbiAgICAgICAgaWQ6IFwicGFnZXNcIixcbiAgICAgICAgbGFiZWw6IFwiV2Vic2l0ZSBwYWdlc1wiLFxuICAgICAgICB2YWx1ZTogb3ZlciA/IFwib3ZlclwiIDogXCJ1bmRlclwiLFxuICAgICAgICBvcHRpb25zOiBbXG4gICAgICAgICAgeyB2YWx1ZTogXCJ1bmRlclwiLCBsYWJlbDogYFVwIHRvICR7c3RhcnRlclBhZ2VDYXB9YCB9LFxuICAgICAgICAgIHsgdmFsdWU6IFwib3ZlclwiLCBsYWJlbDogYCR7c3RhcnRlclBhZ2VDYXB9K2AgfVxuICAgICAgICBdXG4gICAgICB9XG4gICAgXSxcbiAgICBwYXJ0czogW10sXG4gICAgYWRkOiBudWxsXG4gIH07XG59XG5mdW5jdGlvbiBtYW5hZ2VtZW50Um93KHJlc3VsdCkge1xuICBjb25zdCBsaW5lID0gcmVzdWx0LmxpbmVzLmZpbmQoKGl0ZW0pID0+IGl0ZW0uaWQgPT09IG1hbmFnZW1lbnRMaW5lSWQpO1xuICBjb25zdCBzcGxpdCA9IHsgLi4ubm9Ib3VycygpLCBwcm9qZWN0OiBsaW5lPy5vcGVuSG91cnMgPz8gMCB9O1xuICByZXR1cm4ge1xuICAgIGlkOiBtYW5hZ2VtZW50TGluZUlkLFxuICAgIGxhYmVsOiBcIlByb2plY3QgbWFuYWdlbWVudFwiLFxuICAgIG5vdGU6IGxpbmU/Lm1vZGUgPz8gXCJcIixcbiAgICBob3Vyczogc3BsaXQucHJvamVjdCxcbiAgICBzcGxpdCxcbiAgICBraW5kOiBcInByb2plY3RcIixcbiAgICBvbjogdHJ1ZSxcbiAgICBzd2l0Y2hhYmxlOiBmYWxzZSxcbiAgICBkaXNhYmxlZDogZmFsc2UsXG4gICAgdGFnczogW10sXG4gICAgY29udHJvbHM6IFtdLFxuICAgIHBhcnRzOiBbXSxcbiAgICBhZGQ6IG51bGxcbiAgfTtcbn1cbmZ1bmN0aW9uIGJhc2ljc1BhcnQocmVzdWx0KSB7XG4gIGNvbnN0IHJvd3MgPSBbXCJ0ZW1wbGF0ZXNcIiwgXCJzZWN0aW9uc1wiLCBcIm1lbnVcIiwgXCJsYW5ndWFnZXNcIl0ubWFwKChpZCkgPT4gdGlsZVJvdyhyZXN1bHQsIGdldFRpbGUoaWQpKSk7XG4gIGNvbnN0IHByb2plY3RzID0gcHJvamVjdElkcygpO1xuICBjb25zdCBmb2xkcyA9IFtcbiAgICB7XG4gICAgICBpZDogXCJmaXhlZFwiLFxuICAgICAgdGl0bGU6IFwiSGVhZGVyLCBmb290ZXIgYW5kIGxhdW5jaFwiLFxuICAgICAgbm90ZTogXCJBbHdheXMgaW46IG9uIGV2ZXJ5IHBhZ2UsIGFuZCB0aGUgZ28tbGl2ZVwiLFxuICAgICAgc3VtczogeyAuLi5ub0hvdXJzKCksIGRlc2lnbjogZGVzaWduRm9yKHJlc3VsdCwgLi4uZml4ZWRJZHMpLCBidWlsZDogZml4ZWRIb3VycyhyZXN1bHQpIH0sXG4gICAgICByb3dzOiBmaXhlZElkcy5tYXAoKGlkKSA9PiB0aWxlUm93KHJlc3VsdCwgZ2V0VGlsZShpZCkpKVxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6IFwicHJvamVjdFwiLFxuICAgICAgdGl0bGU6IHByb2plY3ROYW1lLFxuICAgICAgbm90ZTogXCJBbHdheXMgaW46IGtpY2stb2ZmLCB0cmFpbmluZywgcHJvamVjdCBtYW5hZ2VtZW50XCIsXG4gICAgICBzdW1zOiB7XG4gICAgICAgIC4uLm5vSG91cnMoKSxcbiAgICAgICAgcHJvamVjdDogcHJvamVjdHMucmVkdWNlKChzdW0sIGlkKSA9PiBzdW0gKyBsaW5lSG91cnMocmVzdWx0LCBpZCksIDApXG4gICAgICB9LFxuICAgICAgcm93czogW1xuICAgICAgICAuLi5wcm9qZWN0cy5maWx0ZXIoKGlkKSA9PiBpZCAhPT0gbWFuYWdlbWVudExpbmVJZCkubWFwKChpZCkgPT4gdGlsZVJvdyhyZXN1bHQsIGdldFRpbGUoaWQpKSksXG4gICAgICAgIG1hbmFnZW1lbnRSb3cocmVzdWx0KVxuICAgICAgXVxuICAgIH1cbiAgXTtcbiAgcmV0dXJuIHtcbiAgICBzdW1zOiB7XG4gICAgICAuLi5ub0hvdXJzKCksXG4gICAgICBwcm9qZWN0OiBzdGVwSG91cnMocmVzdWx0LCBcImJhc2ljc1wiLCBcInByb2plY3RcIiksXG4gICAgICBkZXNpZ246IGRlc2lnbkZvcihyZXN1bHQsIC4uLmJhc2ljc1RpbGVJZHMpLFxuICAgICAgYnVpbGQ6IHN0ZXBIb3VycyhyZXN1bHQsIFwiYmFzaWNzXCIsIFwiaW1wbGVtZW50YXRpb25cIikgKyBzdGVwSG91cnMocmVzdWx0LCBcImxhbmd1YWdlc1wiKVxuICAgIH0sXG4gICAgcm93czogWy4uLnJvd3MsIHBhZ2VzUm93KHJlc3VsdCldLFxuICAgIGZvbGRzXG4gIH07XG59XG5mdW5jdGlvbiBmZWF0dXJlc1BhcnQocmVzdWx0KSB7XG4gIGNvbnN0IHRpbGVzID0gcmVzdWx0LnNlbGVjdGlvbi50aWxlcztcbiAgY29uc3Qgb24gPSBsYW5lSWRzLmZpbHRlcigoaWQpID0+IGlzSW4odGlsZXMsIGlkKSk7XG4gIHJldHVybiB7XG4gICAgY291bnQ6IG9uLmxlbmd0aCxcbiAgICBvZjogbGFuZUlkcy5sZW5ndGgsXG4gICAgc3Vtczoge1xuICAgICAgY29udGVudDogc3RlcEhvdXJzKHJlc3VsdCwgXCJjb250ZW50XCIpLFxuICAgICAgZGVzaWduOiBkZXNpZ25Gb3IocmVzdWx0LCAuLi5sYW5lSWRzLCAuLi5wYXJ0SWRzKSxcbiAgICAgIGJ1aWxkOiBzdGVwSG91cnMocmVzdWx0LCBcImFkZG9uc1wiLCBcImltcGxlbWVudGF0aW9uXCIpLFxuICAgICAgcHJvamVjdDogc3RlcEhvdXJzKHJlc3VsdCwgXCJhZGRvbnNcIiwgXCJwcm9qZWN0XCIpXG4gICAgfSxcbiAgICByb3dzOiBvbi5tYXAoKGlkKSA9PiBpZCA9PT0gY2F0YWxvZ3VlSWQgPyBjYXRhbG9ndWVSb3cocmVzdWx0KSA6IHRpbGVSb3cocmVzdWx0LCBnZXRUaWxlKGlkKSkpXG4gIH07XG59XG52YXIgc2hlbGZHcm91cHMgPSBbXG4gIFtcIkFueSBwYWNrYWdlXCIsIFwiQW55IHBhY2thZ2VcIl0sXG4gIFtcIk5lZWRzIEdyb3d0aFwiLCBcIkdyb3d0aFwiXSxcbiAgW1wiTmVlZHMgUGxhdGZvcm1cIiwgXCJQbGF0Zm9ybVwiXVxuXTtcbmZ1bmN0aW9uIHNoZWxmUGFydChyZXN1bHQpIHtcbiAgY29uc3QgdGlsZXMgPSByZXN1bHQuc2VsZWN0aW9uLnRpbGVzO1xuICBjb25zdCBvZmYgPSBsYW5lSWRzLmZpbHRlcigoaWQpID0+ICFpc0luKHRpbGVzLCBpZCkpO1xuICBjb25zdCBzaGVsZlJvdyA9IChpZCkgPT4ge1xuICAgIGNvbnN0IHRpbGUgPSBnZXRUaWxlKGlkKTtcbiAgICBjb25zdCBibG9ja2VkID0gYmxvY2tlZFNoZWxmSWRzLmluY2x1ZGVzKGlkKTtcbiAgICBjb25zdCBtYXJrID0gdGllck1hcmsodGlsZSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkLFxuICAgICAgbGFiZWw6IHJvd0xhYmVsKHRpbGUpLFxuICAgICAgbm90ZTogdGlsZU5vdGUodGlsZSwgY2hvaWNlT2YocmVzdWx0LnNlbGVjdGlvbikpLFxuICAgICAgdGFnczogWy4uLm1hcmsgPyBbbWFya10gOiBbXSwgLi4uYmxvY2tlZCA/IFtcIkluIGRldmVsb3BtZW50XCJdIDogW11dLFxuICAgICAgYWRkOiBibG9ja2VkIHx8IHRpbGUuaG91cklucHV0ID8gbnVsbCA6IGFkZEN1ZShyZXN1bHQsIGlkKSxcbiAgICAgIGJsb2NrZWRcbiAgICB9O1xuICB9O1xuICBjb25zdCBncm91cHMgPSBzaGVsZkdyb3Vwcy5tYXAoKFtydWxlLCB0aXRsZV0pID0+ICh7XG4gICAgdGl0bGUsXG4gICAgcm93czogW1xuICAgICAgLi4ub2ZmLmZpbHRlcigoaWQpID0+IHNoZWxmR3JvdXBPZihpZCkgPT09IHJ1bGUpLFxuICAgICAgLi4uYmxvY2tlZFNoZWxmSWRzLmZpbHRlcigoaWQpID0+IHNoZWxmR3JvdXBPZihpZCkgPT09IHJ1bGUpXG4gICAgXS5tYXAoc2hlbGZSb3cpXG4gIH0pKS5maWx0ZXIoKGdyb3VwKSA9PiBncm91cC5yb3dzLmxlbmd0aCA+IDApO1xuICByZXR1cm4geyBjb3VudDogb2ZmLmxlbmd0aCwgZ3JvdXBzIH07XG59XG5mdW5jdGlvbiBtaXNzaW5nRW50cmllcyhyZXN1bHQpIHtcbiAgY29uc3QgdGlsZXMgPSByZXN1bHQuc2VsZWN0aW9uLnRpbGVzO1xuICByZXR1cm4gT2JqZWN0LmtleXModGlsZXMpLm1hcCgoaWQpID0+IGdldFRpbGUoaWQpKS5maWx0ZXIoKHRpbGUpID0+IHRpbGUuaG91cklucHV0ICYmICF0aWxlLmRlc2lnbk9mICYmICF0aWxlc1t0aWxlLmlkXSAmJiAhKHRpbGUuZGVzaWduSW5wdXQgJiYgdGlsZXNbdGlsZS5kZXNpZ25JbnB1dF0pKS5tYXAoKHRpbGUpID0+IHRpbGUuaWQgPT09IFwiY2F0YWxvZ3VlLWN1c3RvbVwiID8gXCJQcm9kdWN0IGNhdGFsb2d1ZSAoQ3VzdG9tKVwiIDogdGlsZS5sYWJlbCk7XG59XG5mdW5jdGlvbiBjdXJ2ZShyZXN1bHQpIHtcbiAgaWYgKGNob2ljZU9mKHJlc3VsdC5zZWxlY3Rpb24pICE9PSBcImFpXCIpXG4gICAgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGJhbmRzID0gYWlEaXNjb3VudEJhbmRzKCk7XG4gIGNvbnN0IGxhc3QgPSBiYW5kcy5hdCgtMSk/LmZyb20gPz8gMTAwO1xuICBjb25zdCBlbmQgPSBNYXRoLm1heChsYXN0ICogMiwgTWF0aC5jZWlsKHJlc3VsdC5ob3VycyAqIDEuMjUgLyAxMCkgKiAxMCwgNTApO1xuICBjb25zdCBwb2ludHMgPSBbXTtcbiAgZm9yIChsZXQgaG91cnMgPSAxMDtob3VycyA8PSBlbmQ7IGhvdXJzICs9IDEwKSB7XG4gICAgcG9pbnRzLnB1c2goeyBob3VycywgcGVyY2VudDogTWF0aC5yb3VuZChkaXNjb3VudFNoYXJlKGhvdXJzLCBiYW5kcykgLyBob3VycyAqIDEwKSAvIDEwIH0pO1xuICB9XG4gIHJldHVybiBwb2ludHM7XG59XG5mdW5jdGlvbiBlc3RpbWF0ZVZpZXcoY29kZSkge1xuICBjb25zdCByZXN1bHQgPSBxdW90ZShzZWxlY3Rpb25PZjIoY29kZSkpO1xuICBjb25zdCBzdW1tYXJ5ID0gaG91cnNTdW1tYXJ5KHJlc3VsdCk7XG4gIGNvbnN0IGZpbmFsQ29kZSA9IGVuY29kZVNlbGVjdGlvbihyZXN1bHQuc2VsZWN0aW9uKTtcbiAgcmV0dXJuIHtcbiAgICBjb2RlOiBmaW5hbENvZGUsXG4gICAgbGluazogbGlua0ZvcihmaW5hbENvZGUpLFxuICAgIGhvdXJzOiByZXN1bHQuaG91cnMsXG4gICAgdG90YWxIb3VyczogcmVzdWx0LnRvdGFsSG91cnMsXG4gICAgZGlzY291bnQ6IHJlc3VsdC5kaXNjb3VudCxcbiAgICBwYWNrYWdlTGFiZWw6IHJlc3VsdC5sYWJlbCxcbiAgICBlZGl0aW9uOiBgQ29udGVudCBIdWIgJHtlZGl0aW9uTGFiZWxbcmVzdWx0LmVkaXRpb25dfWAsXG4gICAgcGFja2FnZVJlYXNvbnM6IHJlc3VsdC5wYWNrYWdlUmVhc29ucyxcbiAgICBlZGl0aW9uUmVhc29uczogcmVzdWx0LmVkaXRpb25SZWFzb25zLFxuICAgIHRvdGFsczoge1xuICAgICAgZGVzaWduOiByZXN1bHQuZGVzaWduSG91cnMsXG4gICAgICBidWlsZDogcmVzdWx0LmltcGxlbWVudGF0aW9uSG91cnMsXG4gICAgICBjb250ZW50OiByZXN1bHQuY29udGVudEhvdXJzLFxuICAgICAgcHJvamVjdDogcmVzdWx0LnByb2plY3RIb3Vyc1xuICAgIH0sXG4gICAgZGVzaWduOiBkZXNpZ25QYXJ0KHJlc3VsdCksXG4gICAgYmFzaWNzOiBiYXNpY3NQYXJ0KHJlc3VsdCksXG4gICAgZmVhdHVyZXM6IGZlYXR1cmVzUGFydChyZXN1bHQpLFxuICAgIHNoZWxmOiBzaGVsZlBhcnQocmVzdWx0KSxcbiAgICBicmVha2Rvd246IHtcbiAgICAgIHRpdGxlOiBzdW1tYXJ5LnRpdGxlLFxuICAgICAgZ3JvdXBzOiBzdW1tYXJ5Lmdyb3Vwcy5tYXAoKGdyb3VwKSA9PiAoe1xuICAgICAgICBoZWFkaW5nOiBncm91cC5oZWFkaW5nLFxuICAgICAgICBob3VyczogaG91cnNMYWJlbChncm91cC5ob3VycyksXG4gICAgICAgIGxpbmVzOiBncm91cC5saW5lcy5tYXAoKGxpbmUpID0+ICh7XG4gICAgICAgICAgbmFtZTogbGluZS5uYW1lLFxuICAgICAgICAgIGhvdXJzOiBsaW5lLmhvdXJzID09PSBudWxsID8gXCJcIiA6IGxpbmUuaG91cnMgPT09IFwiaW5jbHVkZWRcIiA/IFwiaW5jbHVkZWRcIiA6IGhvdXJzTGFiZWwobGluZS5ob3VycylcbiAgICAgICAgfSkpXG4gICAgICB9KSksXG4gICAgICBkaXNjb3VudDogc3VtbWFyeS5kaXNjb3VudCA/IHsgbmFtZTogc3VtbWFyeS5kaXNjb3VudC5uYW1lLCBob3VyczogbWludXNIb3VycyhzdW1tYXJ5LmRpc2NvdW50LmhvdXJzKSB9IDogbnVsbCxcbiAgICAgIHRvdGFsOiBob3Vyc0xhYmVsKHN1bW1hcnkudG90YWwpXG4gICAgfSxcbiAgICBtaXNzaW5nOiBtaXNzaW5nRW50cmllcyhyZXN1bHQpLFxuICAgIGN1cnZlOiBjdXJ2ZShyZXN1bHQpXG4gIH07XG59XG52YXIgZ3JvdXBMYWJlbHMgPSBicmVha2Rvd25Hcm91cHMubWFwKChncm91cCkgPT4gZ3JvdXAubGFiZWwpO1xudmFyIGluY2x1ZGVkTWFyayA9IFwiLCBpbmNsdWRlZFwiO1xuZnVuY3Rpb24gcGxhY2VPZjIobmFtZSkge1xuICBjb25zdCBhdCA9IG5hbWUuaW5kZXhPZihcIiDCtyBcIik7XG4gIGNvbnN0IGhlYWQgPSBhdCA+IDAgPyBuYW1lLnNsaWNlKDAsIGF0KSA6IG5hbWU7XG4gIGlmICghZ3JvdXBMYWJlbHMuaW5jbHVkZXMoaGVhZCkpXG4gICAgcmV0dXJuIHsgZ3JvdXA6IFwiXCIsIHNob3J0OiBuYW1lLCBpbmNsdWRlZDogZmFsc2UgfTtcbiAgY29uc3QgcmVzdCA9IGF0ID4gMCA/IG5hbWUuc2xpY2UoYXQgKyAzKSA6IG5hbWU7XG4gIGNvbnN0IGluY2x1ZGVkID0gcmVzdC5lbmRzV2l0aChpbmNsdWRlZE1hcmspO1xuICByZXR1cm4ge1xuICAgIGdyb3VwOiBoZWFkLFxuICAgIHNob3J0OiBpbmNsdWRlZCA/IHJlc3Quc2xpY2UoMCwgLWluY2x1ZGVkTWFyay5sZW5ndGgpIDogcmVzdCxcbiAgICBpbmNsdWRlZFxuICB9O1xufVxuZnVuY3Rpb24gcHJldmlld1F1b3RlKGNvZGUsIHJhdGUsIGV4dHJhUGVyY2VudCwgZGVhbE5hbWUsIGRlYWxMaW5lcyA9IFtdLCBvd25JZHMgPSBudWxsKSB7XG4gIGNvbnN0IGxpbmVzID0gZXN0aW1hdGVMaW5lcyh7IGxpbms6IGNvZGUsIHJhdGUsIGV4dHJhUGVyY2VudCwgZGVhbE5hbWUsIHRvZGF5OiBuZXcgRGF0ZSB9KTtcbiAgaWYgKCFsaW5lcy5vaylcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHByb2JsZW06IGxpbmVzLnByb2JsZW0gfTtcbiAgY29uc3Qgb3VycyA9IChsaW5lKSA9PiAoe1xuICAgIC4uLmxpbmUsXG4gICAgLi4ucGxhY2VPZjIobGluZS5uYW1lKSxcbiAgICBkaXNjb3VudEFtb3VudDogMCxcbiAgICBhbW91bnQ6IGxpbmVDZW50cyhsaW5lKSAvIDEwMCxcbiAgICBieUhhbmQ6IGZhbHNlXG4gIH0pO1xuICBjb25zdCBhZGRlZCA9IGFkZGVkTGluZXMoZGVhbExpbmVzLCBvd25JZHMpLm1hcChhZGRlZExpbmUpO1xuICBjb25zdCBieUhhbmQgPSBhZGRlZC5tYXAoKHsgaWQ6IF9pZCwgLi4ubGluZSB9KSA9PiAoe1xuICAgIC4uLmxpbmUsXG4gICAgZ3JvdXA6IFwiXCIsXG4gICAgc2hvcnQ6IGxpbmUubmFtZSxcbiAgICBpbmNsdWRlZDogZmFsc2UsXG4gICAgYW1vdW50OiBsaW5lQ2VudHMobGluZSkgLyAxMDAsXG4gICAgYnlIYW5kOiB0cnVlXG4gIH0pKTtcbiAgY29uc3QgYWRkZWRUb3RhbCA9IGxpbmVzVG90YWwoYWRkZWQpO1xuICByZXR1cm4ge1xuICAgIG9rOiB0cnVlLFxuICAgIHRpdGxlOiBsaW5lcy50aXRsZSxcbiAgICBsaW5lczogW1xuICAgICAgLi4ubGluZXMubGluZXMubWFwKG91cnMpLFxuICAgICAgLi4ubGluZXMuZGlzY291bnROb3RlID8gW291cnMobGluZXMuZGlzY291bnROb3RlKV0gOiBbXSxcbiAgICAgIC4uLmJ5SGFuZCxcbiAgICAgIC4uLmxpbmVzLmVkaXRpb25Ob3Rlcy5tYXAob3VycylcbiAgICBdLFxuICAgIGVzdGltYXRlVG90YWw6IGxpbmVzLnRvdGFsLFxuICAgIGFkZGVkVG90YWwsXG4gICAgdG90YWw6IE1hdGgucm91bmQoKGxpbmVzLnRvdGFsICsgYWRkZWRUb3RhbCkgKiAxMDApIC8gMTAwLFxuICAgIGFpUGVyY2VudDogbGluZXMuYWlQZXJjZW50LFxuICAgIGV4dHJhUGVyY2VudDogbGluZXMuZXh0cmFQZXJjZW50XG4gIH07XG59XG5mdW5jdGlvbiBxdW90ZVN0YXRlKHN0YXR1cywgcXVvdGVJZCkge1xuICBpZiAoIXN0YXR1cylcbiAgICByZXR1cm4gbnVsbDtcbiAgY29uc3QgeyB3aGVuLCB3aGF0IH0gPSBzdGF0dXNQYXJ0cyhzdGF0dXMpO1xuICBjb25zdCBzdGF0ZSA9ICh0b25lLCB0aXRsZSwgc2hvcnQpID0+ICh7XG4gICAgdG9uZSxcbiAgICB0aXRsZSxcbiAgICBkZXRhaWw6IHN0YXR1cyxcbiAgICBzaG9ydFxuICB9KTtcbiAgaWYgKHN0YXR1cy5zdGFydHNXaXRoKHN0YXR1c1N0YXJ0cy5xdW90ZWQpIHx8IC9eRHJhZnQgcXVvdGUgXFxkKyBtYWRlIC8udGVzdChzdGF0dXMpKSB7XG4gICAgcmV0dXJuIHN0YXRlKFwic3VjY2Vzc1wiLCBcIkRyYWZ0IHF1b3RlIHJlYWR5XCIsIHdoZW4gPz8gd2hhdCk7XG4gIH1cbiAgaWYgKHN0YXR1cy5zdGFydHNXaXRoKHN0YXR1c1N0YXJ0cy5ub3REb25lKSlcbiAgICByZXR1cm4gc3RhdGUoXCJlcnJvclwiLCBcIk5vdCBkb25lXCIsIHdoYXQpO1xuICBpZiAoc3RhdHVzLnN0YXJ0c1dpdGgoc3RhdHVzU3RhcnRzLnNhdmVkKSkge1xuICAgIGNvbnN0IHNhdmVkID0gd2hlbiA/IGBFc3RpbWF0ZSBzYXZlZCAke3doZW59YCA6IHdoYXQ7XG4gICAgcmV0dXJuIHF1b3RlSWQgPyBzdGF0ZShcIndhcm5pbmdcIiwgXCJRdW90ZSBvbGRlciB0aGFuIHRoZSBlc3RpbWF0ZVwiLCBzYXZlZCkgOiBzdGF0ZShcImRlZmF1bHRcIiwgXCJObyBxdW90ZSB5ZXRcIiwgc2F2ZWQpO1xuICB9XG4gIHJldHVybiBzdGF0ZShcImRlZmF1bHRcIiwgXCJTdGF0dXNcIiwgc3RhdHVzKTtcbn1cbmZ1bmN0aW9uIHN0YXR1c1BhcnRzKHN0YXR1cykge1xuICByZXR1cm4ge1xuICAgIHdoZW46IC9cXGR7MSwyfSBbQS1aXVthLXpdKyBcXGR7NH0sIFxcZHsyfTpcXGR7Mn0gVVRDLy5leGVjKHN0YXR1cyk/LlswXSA/PyBudWxsLFxuICAgIHdoYXQ6IHN0YXR1cy5zcGxpdCgvIFVUQzogLylbMV0gPz8gc3RhdHVzXG4gIH07XG59XG5mdW5jdGlvbiBzdGVwU3RhdGVzKGlucHV0KSB7XG4gIGNvbnN0IHsgc3RhdHVzLCBxdW90ZUlkLCBzYXZlZEhvdXJzLCBjaGFuZ2VkIH0gPSBpbnB1dDtcbiAgY29uc3QgbGFzdCA9IHN0YXR1cyA/IHN0YXR1c1BhcnRzKHN0YXR1cykgOiB7IHdoZW46IG51bGwsIHdoYXQ6IFwiXCIgfTtcbiAgY29uc3Qgc2F2ZWRMYXN0ID0gISFzdGF0dXM/LnN0YXJ0c1dpdGgoc3RhdHVzU3RhcnRzLnNhdmVkKTtcbiAgY29uc3QgcXVvdGVkID0gISFzdGF0dXMgJiYgKHN0YXR1cy5zdGFydHNXaXRoKHN0YXR1c1N0YXJ0cy5xdW90ZWQpIHx8IC9eRHJhZnQgcXVvdGUgXFxkKyBtYWRlIC8udGVzdChzdGF0dXMpKTtcbiAgY29uc3QgZGF5ID0gbGFzdC53aGVuPy5zcGxpdChcIixcIilbMF0gPz8gbnVsbDtcbiAgY29uc3Qga25vd24gPSAhIXN0YXR1cyAmJiAhIWRheSAmJiAoc2F2ZWRMYXN0IHx8IHF1b3RlZCk7XG4gIGNvbnN0IG5vdGUgPSAha25vd24gPyBcIlNhdmVkIGVhcmxpZXJcIiA6IHNhdmVkTGFzdCA/IGBTYXZlZCAke2RheX1gIDogYFVzZWQgaW4gdGhlIGRyYWZ0IHF1b3RlLCAke2RheX1gO1xuICBjb25zdCBtb3JlID0gIWtub3duID8gbnVsbCA6IHNhdmVkTGFzdCA/IHN0YXR1cyA6IGBTYXZlZCB3aXRoIHRoZSBkcmFmdCBxdW90ZSwgJHtsYXN0LndoZW59LmA7XG4gIGNvbnN0IHNhdmUgPSBzYXZlZEhvdXJzID09PSBudWxsID8ge1xuICAgIHRvbmU6IFwid2FybmluZ1wiLFxuICAgIHRpdGxlOiBcIk5vdCBzYXZlZCB5ZXRcIixcbiAgICB3aHk6IG51bGwsXG4gICAgbm90ZTogXCJOb3RoaW5nIHNhdmVkIHlldFwiLFxuICAgIG1vcmU6IG51bGxcbiAgfSA6IHtcbiAgICAuLi5jaGFuZ2VkID8geyB0b25lOiBcIndhcm5pbmdcIiwgdGl0bGU6IFwiVW5zYXZlZCBjaGFuZ2VzXCIsIHdoeTogbnVsbCB9IDogeyB0b25lOiBcInN1Y2Nlc3NcIiwgdGl0bGU6IFwiU2F2ZWRcIiwgd2h5OiBudWxsIH0sXG4gICAgbm90ZSxcbiAgICBtb3JlXG4gIH07XG4gIGNvbnN0IHF1b3RlU3RlcCA9IHN0YXR1cz8uc3RhcnRzV2l0aChzdGF0dXNTdGFydHMubm90RG9uZSkgPyB7IHRvbmU6IFwiZXJyb3JcIiwgdGl0bGU6IFwiTm90IGRvbmVcIiwgd2h5OiBzdGF0dXMgfSA6ICFxdW90ZUlkID8geyB0b25lOiBcImRlZmF1bHRcIiwgdGl0bGU6IFwiTm8gcXVvdGUgeWV0XCIsIHdoeTogbnVsbCB9IDogc2F2ZWRMYXN0IHx8IGNoYW5nZWQgPyB7XG4gICAgdG9uZTogXCJ3YXJuaW5nXCIsXG4gICAgdGl0bGU6IFwiT3V0IG9mIGRhdGVcIixcbiAgICB3aHk6IFwiVGhlIGRyYWZ0IHF1b3RlIHdhcyBtYWRlIGZyb20gYW4gZWFybGllciBlc3RpbWF0ZS4gQ3JlYXRlIHF1b3RlIG1ha2VzIGEgbmV3IG9uZS5cIlxuICB9IDogcXVvdGVkID8geyB0b25lOiBcInN1Y2Nlc3NcIiwgdGl0bGU6IFwiRHJhZnQgcXVvdGUgcmVhZHlcIiwgd2h5OiBzdGF0dXMgfSA6IHsgdG9uZTogXCJkZWZhdWx0XCIsIHRpdGxlOiBcIkRyYWZ0IHF1b3RlXCIsIHdoeTogc3RhdHVzID8/IG51bGwgfTtcbiAgcmV0dXJuIHsgc2F2ZSwgcXVvdGU6IHF1b3RlU3RlcCB9O1xufVxuXG4vLyBzcmMvaHVic3BvdC9jYXJkLWVuZ2luZS50c1xudmFyIGxpbmVJdGVtUHJvcHMgPSBbXG4gIGh1YnNwb3RQcm9wcy5saW5lTmFtZSxcbiAgaHVic3BvdFByb3BzLnF1YW50aXR5LFxuICBodWJzcG90UHJvcHMucHJpY2UsXG4gIGh1YnNwb3RQcm9wcy5kaXNjb3VudFBlcmNlbnQsXG4gIGh1YnNwb3RQcm9wcy5kaXNjb3VudEFtb3VudCxcbiAgaHVic3BvdFByb3BzLnBvc2l0aW9uXG5dO1xudmFyIGVzdGltYXRvclVybCA9IHNpdGVVcmw7XG5leHBvcnQge1xuICBhcHBseUFjdGlvbixcbiAgY29kZUZyb21MaW5rLFxuICBkZWFsUHJvcHMsXG4gIGVzdGltYXRlVmlldyxcbiAgZXN0aW1hdG9yVXJsLFxuICBsaW5lSXRlbVByb3BzLFxuICBsaW5rRm9yLFxuICBwcmV2aWV3UXVvdGUsXG4gIHF1b3RlU3RhdGUsXG4gIHN0ZXBTdGF0ZXMsXG4gIHdpbmRvd1BhcmFtc1xufTtcbiIsImltcG9ydCB7IGdldFdvcmtlckdsb2JhbHMgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9nbG9iYWwtdXRpbHMuanMnO1xuLy8gVHlwZSBndWFyZCBmb3IgQ3JtUHJvcGVydGllc1Jlc3BvbnNlXG5mdW5jdGlvbiBpc0NybVByb3BlcnRpZXNSZXNwb25zZShkYXRhKSB7XG4gICAgaWYgKFxuICAgIC8vIENvbmZpcm0gdGhlIGRhdGEgaXMgYSBkZWZpbmVkIG9iamVjdFxuICAgIGRhdGEgPT09IG51bGwgfHxcbiAgICAgICAgdHlwZW9mIGRhdGEgIT09ICdvYmplY3QnIHx8XG4gICAgICAgIC8vIENvbmZpcm0gYWxsIGtleXMgYW5kIHZhbHVlcyBhcmUgc3RyaW5ncywgb3IgbnVsbFxuICAgICAgICAhT2JqZWN0LmtleXMoZGF0YSkuZXZlcnkoKGtleSkgPT4gdHlwZW9mIGtleSA9PT0gJ3N0cmluZycgJiZcbiAgICAgICAgICAgICh0eXBlb2YgZGF0YVtrZXldID09PSAnc3RyaW5nJyB8fCBkYXRhW2tleV0gPT09IG51bGwpKSkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xufVxuZXhwb3J0IGNvbnN0IGZldGNoQ3JtUHJvcGVydGllcyA9IGFzeW5jIChwcm9wZXJ0eU5hbWVzLCBwcm9wZXJ0aWVzVXBkYXRlZENhbGxiYWNrLCBvcHRpb25zKSA9PiB7XG4gICAgbGV0IHJlc3BvbnNlO1xuICAgIGxldCByZXN1bHQ7XG4gICAgdHJ5IHtcbiAgICAgICAgcmVzcG9uc2UgPSBhd2FpdCBnZXRXb3JrZXJHbG9iYWxzKCkuaHNXb3JrZXJBUEkuZmV0Y2hDcm1Qcm9wZXJ0aWVzKHByb3BlcnR5TmFtZXMsIHByb3BlcnRpZXNVcGRhdGVkQ2FsbGJhY2ssIG9wdGlvbnMpO1xuICAgICAgICByZXN1bHQgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgfVxuICAgIGNhdGNoIChlcnJvcikge1xuICAgICAgICAvLyBPbmx5IGhhbmRsZSBuZXR3b3JrL3BhcnNpbmcgZXJyb3JzLCBub3Qgb3VyIHZhbGlkYXRpb24gZXJyb3JzXG4gICAgICAgIHRocm93IGVycm9yIGluc3RhbmNlb2YgRXJyb3JcbiAgICAgICAgICAgID8gZXJyb3JcbiAgICAgICAgICAgIDogbmV3IEVycm9yKCdGYWlsZWQgdG8gZmV0Y2ggQ1JNIHByb3BlcnRpZXM6IFVua25vd24gZXJyb3InKTtcbiAgICB9XG4gICAgaWYgKHJlc3VsdC5lcnJvcikge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IocmVzdWx0LmVycm9yKTtcbiAgICB9XG4gICAgaWYgKCFpc0NybVByb3BlcnRpZXNSZXNwb25zZShyZXN1bHQuZGF0YSkpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdJbnZhbGlkIHJlc3BvbnNlIGZvcm1hdCcpO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgICBkYXRhOiByZXN1bHQuZGF0YSxcbiAgICAgICAgY2xlYW51cDogcmVzdWx0LmNsZWFudXAgfHwgKCgpID0+IHsgfSksXG4gICAgfTtcbn07XG4iLCJpbXBvcnQgeyB1c2VNZW1vIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgY3JlYXRlVW5wYWdpbmF0ZWRIb29rIH0gZnJvbSAnLi4vLi4vaW50ZXJuYWwvY3JlYXRlVW5wYWdpbmF0ZWRIb29rLmpzJztcbmltcG9ydCB7IGNyZWF0ZU1vY2tBd2FyZUhvb2sgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9ob29rLXV0aWxzLmpzJztcbmltcG9ydCB7IGZldGNoQ3JtUHJvcGVydGllcyB9IGZyb20gJy4uL3V0aWxzL2ZldGNoQ3JtUHJvcGVydGllcy5qcyc7XG5jb25zdCBERUZBVUxUX09QVElPTlMgPSB7fTtcbi8vIE5vIGhvb2tOYW1lIOKAlCBtb2NrIGF3YXJlbmVzcyBpcyBhcHBsaWVkIG9uIHRoZSB3cmFwcGVyIGJlbG93LCB3aGljaCByZXR1cm5zXG4vLyBVc2VDcm1Qcm9wZXJ0aWVzUmVzdWx0ICh3aXRoIGBwcm9wZXJ0aWVzYCkgcmF0aGVyIHRoYW4gVW5wYWdpbmF0ZWRIb29rUmVzdWx0XG4vLyAod2l0aCBgZGF0YWApLiBUaGlzIGtlZXBzIHRoZSBtb2NrIGNvbnRleHQgc2hhcGUgY29uc2lzdGVudC5cbmNvbnN0IF91c2VDcm1Qcm9wZXJ0aWVzQmFzZSA9IGNyZWF0ZVVucGFnaW5hdGVkSG9vayh7XG4gICAgZmV0Y2hGbjogKHByb3BlcnR5TmFtZXMsIG9wdGlvbnMsIG9uUHJvZ3Jlc3NpdmVEYXRhKSA9PiBmZXRjaENybVByb3BlcnRpZXMocHJvcGVydHlOYW1lcywgb25Qcm9ncmVzc2l2ZURhdGEsIG9wdGlvbnMpLFxuICAgIGV4dHJhY3REYXRhOiAoZGF0YSkgPT4gZGF0YSxcbiAgICBkZWZhdWx0RGF0YToge30sXG4gICAgZGVmYXVsdE9wdGlvbnM6IERFRkFVTFRfT1BUSU9OUyxcbiAgICBkZWZhdWx0RXJyb3JNZXNzYWdlOiAnRmFpbGVkIHRvIGZldGNoIENSTSBwcm9wZXJ0aWVzJyxcbn0pO1xuZnVuY3Rpb24gdXNlQ3JtUHJvcGVydGllc0ludGVybmFsKHByb3BlcnR5TmFtZXMsIG9wdGlvbnMgPSBERUZBVUxUX09QVElPTlMpIHtcbiAgICAvLyBTb3J0IGJlZm9yZSB1c2VTdGFibGVWYWx1ZSBzbyB0aGF0IFsnYicsJ2EnXSBhbmQgWydhJywnYiddIHJlc29sdmUgdG8gdGhlXG4gICAgLy8gc2FtZSBzdGFibGUgcmVmZXJlbmNlIGFuZCBkb24ndCB0cmlnZ2VyIHJlZHVuZGFudCBmZXRjaGVzLlxuICAgIGNvbnN0IHNvcnRlZE5hbWVzID0gdXNlTWVtbygoKSA9PiBBcnJheS5pc0FycmF5KHByb3BlcnR5TmFtZXMpID8gWy4uLnByb3BlcnR5TmFtZXNdLnNvcnQoKSA6IHByb3BlcnR5TmFtZXMsIFtwcm9wZXJ0eU5hbWVzXSk7XG4gICAgY29uc3QgeyBkYXRhLCBlcnJvciwgaXNMb2FkaW5nLCBpc1JlZmV0Y2hpbmcsIHJlZmV0Y2ggfSA9IF91c2VDcm1Qcm9wZXJ0aWVzQmFzZShzb3J0ZWROYW1lcywgb3B0aW9ucyk7XG4gICAgcmV0dXJuIHsgcHJvcGVydGllczogZGF0YSwgZXJyb3IsIGlzTG9hZGluZywgaXNSZWZldGNoaW5nLCByZWZldGNoIH07XG59XG4vKipcbiAqIEBkZXByZWNhdGVkIFVzZSBgdXNlUmVjb3JkUHJvcGVydGllc0N1cnJlbnRgIGluc3RlYWQuXG4gKi9cbmV4cG9ydCBjb25zdCB1c2VDcm1Qcm9wZXJ0aWVzID0gY3JlYXRlTW9ja0F3YXJlSG9vaygndXNlQ3JtUHJvcGVydGllcycsIHVzZUNybVByb3BlcnRpZXNJbnRlcm5hbCk7XG4iLCJpbXBvcnQgeyBnZXRXb3JrZXJHbG9iYWxzIH0gZnJvbSAnLi4vLi4vaW50ZXJuYWwvZ2xvYmFsLXV0aWxzLmpzJztcbmZ1bmN0aW9uIGlzQXNzb2NpYXRpb25zUmVzcG9uc2UoZGF0YSkge1xuICAgIGlmIChkYXRhID09PSBudWxsIHx8XG4gICAgICAgIHR5cGVvZiBkYXRhICE9PSAnb2JqZWN0JyB8fFxuICAgICAgICAhQXJyYXkuaXNBcnJheShkYXRhLnJlc3VsdHMpIHx8XG4gICAgICAgIHR5cGVvZiBkYXRhLmhhc01vcmUgIT09ICdib29sZWFuJyB8fFxuICAgICAgICB0eXBlb2YgZGF0YS5uZXh0T2Zmc2V0ICE9PSAnbnVtYmVyJykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiBkYXRhLnJlc3VsdHMuZXZlcnkoKHJlc3VsdCkgPT4gcmVzdWx0ICE9PSBudWxsICYmXG4gICAgICAgIHR5cGVvZiByZXN1bHQgPT09ICdvYmplY3QnICYmXG4gICAgICAgIHR5cGVvZiByZXN1bHQudG9PYmplY3RJZCA9PT0gJ251bWJlcicgJiZcbiAgICAgICAgQXJyYXkuaXNBcnJheShyZXN1bHQuYXNzb2NpYXRpb25UeXBlcykgJiZcbiAgICAgICAgcmVzdWx0LnByb3BlcnRpZXMgIT09IG51bGwgJiZcbiAgICAgICAgdHlwZW9mIHJlc3VsdC5wcm9wZXJ0aWVzID09PSAnb2JqZWN0Jyk7XG59XG5leHBvcnQgY29uc3QgZmV0Y2hBc3NvY2lhdGlvbnMgPSBhc3luYyAocmVxdWVzdCwgb3B0aW9ucykgPT4ge1xuICAgIGxldCByZXNwb25zZTtcbiAgICBsZXQgcmVzdWx0O1xuICAgIHRyeSB7XG4gICAgICAgIHJlc3BvbnNlID0gYXdhaXQgZ2V0V29ya2VyR2xvYmFscygpLmhzV29ya2VyQVBJLmZldGNoQXNzb2NpYXRpb25zKHJlcXVlc3QsIG9wdGlvbnMpO1xuICAgICAgICByZXN1bHQgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgfVxuICAgIGNhdGNoIChlcnJvcikge1xuICAgICAgICB0aHJvdyBlcnJvciBpbnN0YW5jZW9mIEVycm9yXG4gICAgICAgICAgICA/IGVycm9yXG4gICAgICAgICAgICA6IG5ldyBFcnJvcignRmFpbGVkIHRvIGZldGNoIGFzc29jaWF0aW9uczogVW5rbm93biBlcnJvcicpO1xuICAgIH1cbiAgICBpZiAocmVzdWx0LmVycm9yKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihyZXN1bHQuZXJyb3IpO1xuICAgIH1cbiAgICBpZiAoIWlzQXNzb2NpYXRpb25zUmVzcG9uc2UocmVzdWx0LmRhdGEpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignSW52YWxpZCByZXNwb25zZSBmb3JtYXQnKTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgICAgZGF0YTogcmVzdWx0LmRhdGEsXG4gICAgICAgIGNsZWFudXA6IHJlc3VsdC5jbGVhbnVwIHx8ICgoKSA9PiB7IH0pLFxuICAgIH07XG59O1xuIiwiaW1wb3J0IHsgY3JlYXRlUGFnaW5hdGVkSG9vayB9IGZyb20gJy4uLy4uL2ludGVybmFsL2NyZWF0ZVBhZ2luYXRlZEhvb2suanMnO1xuaW1wb3J0IHsgZmV0Y2hBc3NvY2lhdGlvbnMgfSBmcm9tICcuLi91dGlscy9mZXRjaEFzc29jaWF0aW9ucy5qcyc7XG5jb25zdCBERUZBVUxUX09QVElPTlMgPSB7fTtcbi8qKlxuICogQGRlcHJlY2F0ZWQgVXNlIGB1c2VSZWNvcmRBc3NvY2lhdGlvbnNDdXJyZW50YCBpbnN0ZWFkLlxuICovXG5leHBvcnQgY29uc3QgdXNlQXNzb2NpYXRpb25zID0gY3JlYXRlUGFnaW5hdGVkSG9vayh7XG4gICAgaG9va05hbWU6ICd1c2VBc3NvY2lhdGlvbnMnLFxuICAgIGZldGNoRm46IChjb25maWcsIG9wdGlvbnMsIGN1cnNvciwgcGFnZVNpemUpID0+IGZldGNoQXNzb2NpYXRpb25zKHtcbiAgICAgICAgdG9PYmplY3RUeXBlOiBjb25maWc/LnRvT2JqZWN0VHlwZSxcbiAgICAgICAgcHJvcGVydGllczogY29uZmlnPy5wcm9wZXJ0aWVzLFxuICAgICAgICBwYWdlTGVuZ3RoOiBwYWdlU2l6ZSxcbiAgICAgICAgb2Zmc2V0OiBjdXJzb3IsXG4gICAgfSwge1xuICAgICAgICBwcm9wZXJ0aWVzVG9Gb3JtYXQ6IG9wdGlvbnMucHJvcGVydGllc1RvRm9ybWF0LFxuICAgICAgICBmb3JtYXR0aW5nT3B0aW9uczogb3B0aW9ucy5mb3JtYXR0aW5nT3B0aW9ucyxcbiAgICB9KSxcbiAgICBleHRyYWN0UGFnZTogKGRhdGEpID0+ICh7XG4gICAgICAgIHJlc3VsdHM6IGRhdGEucmVzdWx0cyxcbiAgICAgICAgaGFzTW9yZTogZGF0YS5oYXNNb3JlLFxuICAgICAgICBuZXh0Q3Vyc29yOiBkYXRhLm5leHRPZmZzZXQsXG4gICAgfSksXG4gICAgZGVmYXVsdE9wdGlvbnM6IERFRkFVTFRfT1BUSU9OUyxcbiAgICBkZWZhdWx0RXJyb3JNZXNzYWdlOiAnRmFpbGVkIHRvIGZldGNoIGFzc29jaWF0aW9ucycsXG59KTtcbiIsImltcG9ydCB7IGZldGNoRnJvbVdvcmtlciB9IGZyb20gJy4uLy4uL2ludGVybmFsL2ZldGNoRnJvbVdvcmtlci5qcyc7XG5pbXBvcnQgeyBnZXRXb3JrZXJHbG9iYWxzIH0gZnJvbSAnLi4vLi4vaW50ZXJuYWwvZ2xvYmFsLXV0aWxzLmpzJztcbmltcG9ydCB7IGlzUmVjb3JkQXNzb2NpYXRpb25zUmVzcG9uc2UgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9yZWNvcmRBc3NvY2lhdGlvbnNSZXNwb25zZS5qcyc7XG5leHBvcnQgY29uc3QgZmV0Y2hSZWNvcmRBc3NvY2lhdGlvbnNDdXJyZW50ID0gKHJlcXVlc3QpID0+IGZldGNoRnJvbVdvcmtlcih7XG4gICAgY2FsbDogKCkgPT4gZ2V0V29ya2VyR2xvYmFscygpLmhzV29ya2VyQVBJLmZldGNoUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudChyZXF1ZXN0KSxcbiAgICBpc1ZhbGlkOiBpc1JlY29yZEFzc29jaWF0aW9uc1Jlc3BvbnNlLFxuICAgIGZhbGxiYWNrTWVzc2FnZTogJ0ZhaWxlZCB0byBmZXRjaCByZWNvcmQgYXNzb2NpYXRpb25zOiBVbmtub3duIGVycm9yJyxcbn0pO1xuIiwiaW1wb3J0IHsgY3JlYXRlUGFnaW5hdGVkSG9vaywgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9jcmVhdGVQYWdpbmF0ZWRIb29rLmpzJztcbmltcG9ydCB7IGNyZWF0ZU1vY2tBd2FyZUhvb2sgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9ob29rLXV0aWxzLmpzJztcbmltcG9ydCB7IGZldGNoUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudCB9IGZyb20gJy4uL3V0aWxzL2ZldGNoUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudC5qcyc7XG5jb25zdCBERUZBVUxUX09QVElPTlMgPSB7fTtcbmNvbnN0IF91c2VSZWNvcmRBc3NvY2lhdGlvbnNDdXJyZW50QmFzZSA9IGNyZWF0ZVBhZ2luYXRlZEhvb2soe1xuICAgIGZldGNoRm46IChjb25maWcsIG9wdGlvbnMsIGN1cnNvciwgcGFnZVNpemUpID0+IGZldGNoUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudCh7XG4gICAgICAgIHRvT2JqZWN0VHlwZTogY29uZmlnLnRvT2JqZWN0VHlwZSxcbiAgICAgICAgcHJvcGVydGllczogY29uZmlnLnByb3BlcnRpZXMsXG4gICAgICAgIHBhZ2VTaXplLFxuICAgICAgICBhZnRlcjogY3Vyc29yLFxuICAgICAgICBmb3JtYXQ6IG9wdGlvbnMsXG4gICAgfSksXG4gICAgZXh0cmFjdFBhZ2U6IChkYXRhKSA9PiAoe1xuICAgICAgICByZXN1bHRzOiBkYXRhLnJlc3VsdHMsXG4gICAgICAgIGhhc01vcmU6IGRhdGEuaGFzTW9yZSxcbiAgICAgICAgbmV4dEN1cnNvcjogZGF0YS5uZXh0QWZ0ZXIsXG4gICAgfSksXG4gICAgZGVmYXVsdE9wdGlvbnM6IERFRkFVTFRfT1BUSU9OUyxcbiAgICBkZWZhdWx0RXJyb3JNZXNzYWdlOiAnRmFpbGVkIHRvIGZldGNoIHJlY29yZCBhc3NvY2lhdGlvbnMnLFxufSk7XG5mdW5jdGlvbiB1c2VSZWNvcmRBc3NvY2lhdGlvbnNDdXJyZW50SW50ZXJuYWwoeyBmb3JtYXQgPSBERUZBVUxUX09QVElPTlMsIHBhZ2VTaXplLCAuLi5jb25maWcgfSkge1xuICAgIHJldHVybiBfdXNlUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudEJhc2UoeyAuLi5jb25maWcsIHBhZ2VMZW5ndGg6IHBhZ2VTaXplIH0sIGZvcm1hdCk7XG59XG5leHBvcnQgY29uc3QgdXNlUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudCA9IGNyZWF0ZU1vY2tBd2FyZUhvb2soJ3VzZVJlY29yZEFzc29jaWF0aW9uc0N1cnJlbnQnLCB1c2VSZWNvcmRBc3NvY2lhdGlvbnNDdXJyZW50SW50ZXJuYWwpO1xuIiwiaW1wb3J0IHsgZmV0Y2hGcm9tV29ya2VyIH0gZnJvbSAnLi4vLi4vaW50ZXJuYWwvZmV0Y2hGcm9tV29ya2VyLmpzJztcbmltcG9ydCB7IGdldFdvcmtlckdsb2JhbHMgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9nbG9iYWwtdXRpbHMuanMnO1xuaW1wb3J0IHsgaXNSZWNvcmRQcm9wZXJ0aWVzUmVzcG9uc2UgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9yZWNvcmRQcm9wZXJ0aWVzUmVzcG9uc2UuanMnO1xuZXhwb3J0IGNvbnN0IGZldGNoUmVjb3JkUHJvcGVydGllc0N1cnJlbnQgPSAob3B0aW9ucykgPT4gZmV0Y2hGcm9tV29ya2VyKHtcbiAgICBjYWxsOiAoKSA9PiBnZXRXb3JrZXJHbG9iYWxzKCkuaHNXb3JrZXJBUEkuZmV0Y2hSZWNvcmRQcm9wZXJ0aWVzQ3VycmVudChvcHRpb25zKSxcbiAgICBpc1ZhbGlkOiBpc1JlY29yZFByb3BlcnRpZXNSZXNwb25zZSxcbiAgICBmYWxsYmFja01lc3NhZ2U6ICdGYWlsZWQgdG8gZmV0Y2ggcmVjb3JkIHByb3BlcnRpZXM6IFVua25vd24gZXJyb3InLFxufSk7XG4iLCJpbXBvcnQgeyBjcmVhdGVVbnBhZ2luYXRlZEhvb2sgfSBmcm9tICcuLi8uLi9pbnRlcm5hbC9jcmVhdGVVbnBhZ2luYXRlZEhvb2suanMnO1xuaW1wb3J0IHsgY3JlYXRlTW9ja0F3YXJlSG9vayB9IGZyb20gJy4uLy4uL2ludGVybmFsL2hvb2stdXRpbHMuanMnO1xuaW1wb3J0IHsgZmV0Y2hSZWNvcmRQcm9wZXJ0aWVzQ3VycmVudCB9IGZyb20gJy4uL3V0aWxzL2ZldGNoUmVjb3JkUHJvcGVydGllc0N1cnJlbnQuanMnO1xuY29uc3QgREVGQVVMVF9PUFRJT05TID0ge307XG5jb25zdCBfdXNlUmVjb3JkUHJvcGVydGllc0N1cnJlbnRCYXNlID0gY3JlYXRlVW5wYWdpbmF0ZWRIb29rKHtcbiAgICBmZXRjaEZuOiAoY29uZmlnLCBvcHRpb25zKSA9PiBmZXRjaFJlY29yZFByb3BlcnRpZXNDdXJyZW50KHsgLi4uY29uZmlnLCBmb3JtYXQ6IG9wdGlvbnMgfSksXG4gICAgZXh0cmFjdERhdGE6IChkYXRhKSA9PiBkYXRhLFxuICAgIGRlZmF1bHREYXRhOiB7fSxcbiAgICBkZWZhdWx0T3B0aW9uczogREVGQVVMVF9PUFRJT05TLFxuICAgIGRlZmF1bHRFcnJvck1lc3NhZ2U6ICdGYWlsZWQgdG8gZmV0Y2ggcmVjb3JkIHByb3BlcnRpZXMnLFxufSk7XG5mdW5jdGlvbiB1c2VSZWNvcmRQcm9wZXJ0aWVzQ3VycmVudEludGVybmFsKHsgZm9ybWF0ID0gREVGQVVMVF9PUFRJT05TLCAuLi5jb25maWcgfSkge1xuICAgIGNvbnN0IHsgZGF0YSwgZXJyb3IsIGlzTG9hZGluZywgaXNSZWZldGNoaW5nLCByZWZldGNoIH0gPSBfdXNlUmVjb3JkUHJvcGVydGllc0N1cnJlbnRCYXNlKGNvbmZpZywgZm9ybWF0KTtcbiAgICByZXR1cm4geyBwcm9wZXJ0aWVzOiBkYXRhLCBlcnJvciwgaXNMb2FkaW5nLCBpc1JlZmV0Y2hpbmcsIHJlZmV0Y2ggfTtcbn1cbmV4cG9ydCBjb25zdCB1c2VSZWNvcmRQcm9wZXJ0aWVzQ3VycmVudCA9IGNyZWF0ZU1vY2tBd2FyZUhvb2soJ3VzZVJlY29yZFByb3BlcnRpZXNDdXJyZW50JywgdXNlUmVjb3JkUHJvcGVydGllc0N1cnJlbnRJbnRlcm5hbCk7XG4iLCIvKiBXaGF0IGJvdGggY2FyZHMgc2hhcmU6IHRoZSBjYWxsIHRvIHRoZSBhcHAncyBmdW5jdGlvbiwgdGhlIGRlYWwgYW5kIGl0cyBsaW5lIGl0ZW1zLCB0aGUgcmVzdWx0XG4gICBvZiB0aGUgbGFzdCBhY3Rpb24sIGhvdXJzIGJ5IGtpbmQsIHRoZSBob3VycyBicmVha2Rvd24sIHRoZSBxdW90ZSdzIHByZXZpZXcgd2l0aCB0aGUgZGVhbCdzIHJhdGVcbiAgIGFuZCBleHRyYSBkaXNjb3VudCwgdGhlIHRvcCAodGhlIGhvdXJzIGJ5IGtpbmQgYW5kIHRoZSB3b3JrJ3MgdGhyZWUgYm94ZXMpLCBhbmQgdGhlIHNldHVwLiAqL1xuaW1wb3J0IHsgdHlwZSBSZWFjdE5vZGUsIHVzZUVmZmVjdCwgdXNlUmVmLCB1c2VTdGF0ZSB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHtcbiAgQWxlcnQsXG4gIEF1dG9HcmlkLFxuICBCb3gsXG4gIEJ1dHRvbixcbiAgRGl2aWRlcixcbiAgRmxleCxcbiAgSGVhZGluZyxcbiAgSWNvbixcbiAgSW5saW5lLFxuICBMaW5rLFxuICBMaXN0LFxuICBTdGF0dXNUYWcsXG4gIFRhYmxlLFxuICBUYWJsZUJvZHksXG4gIFRhYmxlQ2VsbCxcbiAgVGFibGVIZWFkLFxuICBUYWJsZUhlYWRlcixcbiAgVGFibGVSb3csXG4gIFRhZyxcbiAgVGV4dCxcbiAgVGlsZSxcbiAgVG9vbHRpcCxcbiAgaHVic3BvdCxcbn0gZnJvbSBcIkBodWJzcG90L3VpLWV4dGVuc2lvbnNcIjtcbmltcG9ydCB0eXBlIHsgRXh0ZW5zaW9uUG9pbnRBcGlBY3Rpb25zIH0gZnJvbSBcIkBodWJzcG90L3VpLWV4dGVuc2lvbnNcIjtcbmltcG9ydCB7XG4gIENybVByb3BlcnR5TGlzdCxcbiAgdXNlUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudCxcbiAgdXNlUmVjb3JkUHJvcGVydGllc0N1cnJlbnQsXG59IGZyb20gXCJAaHVic3BvdC91aS1leHRlbnNpb25zL2NybVwiO1xuaW1wb3J0IHtcbiAgdHlwZSBEZWFsTGluZSxcbiAgZGVhbFByb3BzLFxuICB0eXBlIEVzdGltYXRlVmlldyxcbiAgbGluZUl0ZW1Qcm9wcyxcbiAgcHJldmlld1F1b3RlLFxuICB0eXBlIFByZXZpZXdMaW5lLFxuICB0eXBlIFNwbGl0LFxuICB0eXBlIFN0ZXBzLFxuICB0eXBlIFN0ZXBTdGF0ZSxcbn0gZnJvbSBcIi4vZ2VuZXJhdGVkL2VuZ2luZS5qc1wiO1xuXG4vKiogV2hhdCB0aGUgYXBwJ3MgZnVuY3Rpb24gYW5zd2VycyAoc3JjL2h1YnNwb3QvYWN0aW9ucy50cykuICovXG5leHBvcnQgdHlwZSBBY3Rpb25SZXN1bHQgPSB7XG4gIG9rOiBib29sZWFuO1xuICBtZXNzYWdlOiBzdHJpbmc7XG4gIHNldHVwTmVlZGVkPzogYm9vbGVhbjtcbiAgZm9ybUlkPzogc3RyaW5nO1xuICBsaW5rPzogc3RyaW5nO1xuICBxdW90ZUlkPzogc3RyaW5nO1xuICByZXBvcnQ/OiBzdHJpbmdbXTtcbiAgLyoqIE5vdCBhbiBlcnJvcjogbm90aGluZyBoYXBwZW5lZCwgc3VjaCBhcyBhIHdpbmRvdyBjbG9zZWQgd2l0aG91dCBhIHNhdmUuICovXG4gIHF1aWV0PzogYm9vbGVhbjtcbiAgLyoqIFRoZSBhY2NvdW50J3Mgb3duIGN1cnJlbmN5LCBzdWNoIGFzIFwiVVNEXCIuICovXG4gIGN1cnJlbmN5Pzogc3RyaW5nO1xufTtcblxuLyoqIFJ1bnMgYW4gYWN0aW9uIG9mIHRoZSBhcHAncyBmdW5jdGlvbi4gTmV2ZXIgdGhyb3dzOiBhIGZhaWx1cmUgaXMgYSByZXN1bHQgdG9vLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNhbGxGdW5jdGlvbihwYXJhbWV0ZXJzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+KTogUHJvbWlzZTxBY3Rpb25SZXN1bHQ+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBhbnN3ZXI6IHVua25vd24gPSBhd2FpdCBodWJzcG90LnNlcnZlcmxlc3MoXCJlc3RpbWF0ZV9hY3Rpb25zXCIsIHsgcGFyYW1ldGVycyB9KTtcbiAgICAvKiBUaGUgZnVuY3Rpb24gcmV0dXJucyB7IHN0YXR1c0NvZGUsIGJvZHkgfTogSHViU3BvdCBtYXkgaGFuZCBvdmVyIGVpdGhlciAqL1xuICAgIGNvbnN0IGJvZHkgPVxuICAgICAgYW5zd2VyICE9PSBudWxsICYmIHR5cGVvZiBhbnN3ZXIgPT09IFwib2JqZWN0XCIgJiYgXCJib2R5XCIgaW4gYW5zd2VyXG4gICAgICAgID8gKGFuc3dlciBhcyB7IGJvZHk6IHVua25vd24gfSkuYm9keVxuICAgICAgICA6IGFuc3dlcjtcbiAgICBpZiAoYm9keSAhPT0gbnVsbCAmJiB0eXBlb2YgYm9keSA9PT0gXCJvYmplY3RcIiAmJiBcIm9rXCIgaW4gYm9keSkgcmV0dXJuIGJvZHkgYXMgQWN0aW9uUmVzdWx0O1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogXCJUaGUgYXBwJ3MgZnVuY3Rpb24gZ2F2ZSBubyBhbnN3ZXIuXCIgfTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogU3RyaW5nKGVycm9yKSB9O1xuICB9XG59XG5cbmV4cG9ydCB0eXBlIEFjdGlvbnMgPSBFeHRlbnNpb25Qb2ludEFwaUFjdGlvbnM8XCJjcm0ucmVjb3JkLnRhYlwiPjtcblxuZXhwb3J0IGNvbnN0IGRlYWxQcm9wTmFtZXMgPSBbXCJkZWFsbmFtZVwiLCBcImRlYWxfY3VycmVuY3lfY29kZVwiLCAuLi5PYmplY3QudmFsdWVzKGRlYWxQcm9wcyldO1xuXG4vKiBXaGF0IHBlb3BsZSBjaGFuZ2UgZWxzZXdoZXJlIG9uIHRoZSBkZWFsJ3MgcGFnZSB0aGF0IHRoZSBjYXJkcyBzaG93OiB0aGUgcmF0ZSBhbmQgdGhlIGV4dHJhXG4gICBkaXNjb3VudCwgYW5kIHRoZSBsaW5lIGl0ZW1zLCB3aGljaCBjaGFuZ2UgdGhlIGRlYWwncyBhbW91bnQgYW5kIGxpbmUgY291bnQgKi9cbmNvbnN0IHdhdGNoZWRQcm9wcyA9IFtkZWFsUHJvcHMucmF0ZSwgZGVhbFByb3BzLmV4dHJhLCBcImFtb3VudFwiLCBcImhzX251bV9vZl9hc3NvY2lhdGVkX2xpbmVfaXRlbXNcIl07XG5cbi8qKiBUaGUgZGVhbCdzIG93biBhbmQgdGhlIGFwcCdzIHByb3BlcnRpZXMsIGFuZCBpdHMgbGluZSBpdGVtcy4gUmVhZCBhZ2FpbiBhZnRlciBlYWNoIGFjdGlvbixcbiAgICBhbmQgd2hlbiBzb21lb25lIGNoYW5nZXMgdGhlbSBlbHNld2hlcmUgb24gdGhlIGRlYWwncyBwYWdlLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZURlYWwoYWN0aW9uczogQWN0aW9ucykge1xuICBjb25zdCByZWNvcmQgPSB1c2VSZWNvcmRQcm9wZXJ0aWVzQ3VycmVudCh7IHByb3BlcnRpZXM6IGRlYWxQcm9wTmFtZXMgfSk7XG4gIGNvbnN0IGl0ZW1zID0gdXNlUmVjb3JkQXNzb2NpYXRpb25zQ3VycmVudCh7XG4gICAgdG9PYmplY3RUeXBlOiBcIjAtOFwiLFxuICAgIHByb3BlcnRpZXM6IGxpbmVJdGVtUHJvcHMsXG4gICAgcGFnZVNpemU6IDEwMCxcbiAgfSk7XG4gIGNvbnN0IHJlZmV0Y2ggPSBhc3luYyAoKSA9PiB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoW3JlY29yZC5yZWZldGNoKCksIGl0ZW1zLnJlZmV0Y2goKV0pO1xuICB9O1xuICBjb25zdCBsYXRlc3QgPSB1c2VSZWYocmVmZXRjaCk7XG4gIGxhdGVzdC5jdXJyZW50ID0gcmVmZXRjaDtcbiAgLyogT25jZTogSHViU3BvdCBoYXMgbm8gd2F5IHRvIHRha2UgYSBsaXN0ZW5lciBiYWNrICovXG4gIGNvbnN0IGxpc3RlbmluZyA9IHVzZVJlZihmYWxzZSk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKGxpc3RlbmluZy5jdXJyZW50KSByZXR1cm47XG4gICAgbGlzdGVuaW5nLmN1cnJlbnQgPSB0cnVlO1xuICAgIGFjdGlvbnMub25Dcm1Qcm9wZXJ0aWVzVXBkYXRlKHdhdGNoZWRQcm9wcywgKCkgPT4gdm9pZCBsYXRlc3QuY3VycmVudCgpKTtcbiAgfSwgW2FjdGlvbnNdKTtcbiAgLyogQSBkZWFsIHdpdGggbm8gY3VycmVuY3kgb2YgaXRzIG93biBoYXMgdGhlIGFjY291bnQncywgYW5kIHNvIGRvZXMgaXRzIHF1b3RlOiBhc2sgdGhlIGZ1bmN0aW9uXG4gICAgIGZvciBpdCBvbmNlICovXG4gIGNvbnN0IG93biA9IHJlY29yZC5wcm9wZXJ0aWVzLmRlYWxfY3VycmVuY3lfY29kZSB8fCBudWxsO1xuICBjb25zdCBbYWNjb3VudEN1cnJlbmN5LCBzZXRBY2NvdW50Q3VycmVuY3ldID0gdXNlU3RhdGU8c3RyaW5nIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IGFza2VkID0gdXNlUmVmKGZhbHNlKTtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAocmVjb3JkLmlzTG9hZGluZyB8fCBvd24gfHwgYXNrZWQuY3VycmVudCkgcmV0dXJuO1xuICAgIGFza2VkLmN1cnJlbnQgPSB0cnVlO1xuICAgIHZvaWQgY2FsbEZ1bmN0aW9uKHsgYWN0aW9uOiBcImN1cnJlbmN5XCIgfSkudGhlbigoYW5zd2VyKSA9PiB7XG4gICAgICBpZiAoYW5zd2VyLm9rICYmIGFuc3dlci5jdXJyZW5jeSkgc2V0QWNjb3VudEN1cnJlbmN5KGFuc3dlci5jdXJyZW5jeSk7XG4gICAgfSk7XG4gIH0sIFtyZWNvcmQuaXNMb2FkaW5nLCBvd25dKTtcbiAgY29uc3QgbGluZXM6IERlYWxMaW5lW10gPSBpdGVtcy5yZXN1bHRzLm1hcCgoaXRlbSkgPT4gKHtcbiAgICBpZDogU3RyaW5nKGl0ZW0udG9PYmplY3RJZCksXG4gICAgcHJvcGVydGllczogaXRlbS5wcm9wZXJ0aWVzLFxuICB9KSk7XG4gIHJldHVybiB7XG4gICAgcHJvcGVydGllczogcmVjb3JkLnByb3BlcnRpZXMsXG4gICAgLyoqIFRoZSBkZWFsJ3MgY3VycmVuY3ksIG9yIHRoZSBhY2NvdW50J3Mgd2hlbiB0aGUgZGVhbCBoYXMgbm9uZTsgbnVsbCB1bnRpbCBrbm93bi4gKi9cbiAgICBjdXJyZW5jeTogb3duID8/IGFjY291bnRDdXJyZW5jeSxcbiAgICBpc0xvYWRpbmc6IHJlY29yZC5pc0xvYWRpbmcsXG4gICAgbGluZXMsXG4gICAgbGluZXNMb2FkaW5nOiBpdGVtcy5pc0xvYWRpbmcsXG4gICAgLyoqIE1vcmUgdGhhbiAxMDAgbGluZSBpdGVtczogdGhlIHByZXZpZXcgc2hvd3MgdGhlIGZpcnN0IDEwMC4gKi9cbiAgICBtb3JlTGluZXM6IGl0ZW1zLnBhZ2luYXRpb24uaGFzTmV4dFBhZ2UsXG4gICAgcmVmZXRjaCxcbiAgfTtcbn1cblxuZXhwb3J0IHR5cGUgRGVhbCA9IFJldHVyblR5cGU8dHlwZW9mIHVzZURlYWw+O1xuXG5leHBvcnQgZnVuY3Rpb24gbnVtYmVyKHZhbHVlOiBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkKTogbnVtYmVyIHwgbnVsbCB7XG4gIGlmICh2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkIHx8IHZhbHVlLnRyaW0oKSA9PT0gXCJcIikgcmV0dXJuIG51bGw7XG4gIGNvbnN0IHBhcnNlZCA9IE51bWJlcih2YWx1ZSk7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUocGFyc2VkKSA/IHBhcnNlZCA6IG51bGw7XG59XG5cbi8qKiBcIjYsODM5LjAwIFVTRFwiOyB3aXRoIGNlbnRzIGZhbHNlLCBcIjYsODM5IFVTRFwiLCBmb3IgYSBuYXJyb3cgYm94LiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1vbmV5KHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5OiBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkLCBjZW50cyA9IHRydWUpOiBzdHJpbmcge1xuICBjb25zdCBkaWdpdHMgPSBjZW50cyA/IDIgOiAwO1xuICBjb25zdCBhbW91bnQgPSB2YWx1ZS50b0xvY2FsZVN0cmluZyhcImVuLUdCXCIsIHtcbiAgICBtaW5pbXVtRnJhY3Rpb25EaWdpdHM6IGRpZ2l0cyxcbiAgICBtYXhpbXVtRnJhY3Rpb25EaWdpdHM6IGRpZ2l0cyxcbiAgfSk7XG4gIC8qIEEgbm8tYnJlYWsgc3BhY2U6IGluIGEgbmFycm93IGNvbHVtbiwgXCI2LDgzOS4wMCBVU0RcIiBzdGF5cyBvbiBvbmUgbGluZSAqL1xuICByZXR1cm4gY3VycmVuY3kgPyBgJHthbW91bnR9wqAke2N1cnJlbmN5fWAgOiBhbW91bnQ7XG59XG5cbmV4cG9ydCBjb25zdCBob3Vyc1RleHQgPSAoaG91cnM6IG51bWJlcikgPT4gYCR7TWF0aC5yb3VuZChob3VycyAqIDEwMCkgLyAxMDB9aGA7XG5cbi8qKiBUaGUgZGVhbCdzIHF1b3RlIHByZXZpZXcsIHdpdGggaXRzIHJhdGUsIGV4dHJhIGRpc2NvdW50IGFuZCB0aGUgbGluZXMgYWRkZWQgYnkgaGFuZC4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWFsUHJldmlldyhjb2RlOiBzdHJpbmcsIGRlYWw6IERlYWwpIHtcbiAgY29uc3QgcHJvcHMgPSBkZWFsLnByb3BlcnRpZXM7XG4gIHJldHVybiBwcmV2aWV3UXVvdGUoXG4gICAgY29kZSxcbiAgICBudW1iZXIocHJvcHNbZGVhbFByb3BzLnJhdGVdKSxcbiAgICBudW1iZXIocHJvcHNbZGVhbFByb3BzLmV4dHJhXSksXG4gICAgcHJvcHMuZGVhbG5hbWUgPz8gXCJcIixcbiAgICBkZWFsLmxpbmVzLFxuICAgIHByb3BzW2RlYWxQcm9wcy5saW5lSWRzXSA/PyBudWxsLFxuICApO1xufVxuXG4vKiogQSBuZXcgc2Vzc2lvbiBmb3IgdGhlIGVzdGltYXRvciB3aW5kb3c6IHRoZSBzYXZlIGl0IHNlbmRzIGNhcnJpZXMgaXQgYmFjay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBuZXdTZXNzaW9uKCk6IHN0cmluZyB7XG4gIGNvbnN0IHJhbmRvbSA9XG4gICAgdHlwZW9mIGNyeXB0byAhPT0gXCJ1bmRlZmluZWRcIiAmJiBcInJhbmRvbVVVSURcIiBpbiBjcnlwdG9cbiAgICAgID8gY3J5cHRvLnJhbmRvbVVVSUQoKVxuICAgICAgOiBgJHtEYXRlLm5vdygpLnRvU3RyaW5nKDM2KX0tJHtNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zbGljZSgyLCAxMil9YDtcbiAgcmV0dXJuIGBzLSR7cmFuZG9tfWA7XG59XG5cbi8qKiBUaGUgbGFzdCBhY3Rpb24ncyByZXN1bHQ6IGdyZWVuIHdoZW4gZG9uZSwgcmVkIHdoZW4gbm90LCB3aXRoIHRoZSBzZXR1cCdzIHJlcG9ydC4gKi9cbmV4cG9ydCBmdW5jdGlvbiBSZXN1bHRBbGVydCh7IHJlc3VsdCB9OiB7IHJlc3VsdDogQWN0aW9uUmVzdWx0IHwgbnVsbCB9KSB7XG4gIGlmICghcmVzdWx0KSByZXR1cm4gbnVsbDtcbiAgcmV0dXJuIChcbiAgICA8QWxlcnRcbiAgICAgIHRpdGxlPXtyZXN1bHQub2sgPyBcIkRvbmVcIiA6IHJlc3VsdC5xdWlldCA/IFwiTm90aGluZyBzYXZlZFwiIDogXCJOb3QgZG9uZVwifVxuICAgICAgdmFyaWFudD17cmVzdWx0Lm9rID8gXCJzdWNjZXNzXCIgOiByZXN1bHQucXVpZXQgPyBcImluZm9cIiA6IFwiZGFuZ2VyXCJ9XG4gICAgPlxuICAgICAge3Jlc3VsdC5tZXNzYWdlfVxuICAgICAge3Jlc3VsdC5yZXBvcnQgJiYgcmVzdWx0LnJlcG9ydC5sZW5ndGggPiAwID8gKFxuICAgICAgICA8TGlzdCB2YXJpYW50PVwidW5vcmRlcmVkXCI+XG4gICAgICAgICAge3Jlc3VsdC5yZXBvcnQubWFwKChsaW5lKSA9PiAoXG4gICAgICAgICAgICA8VGV4dCBrZXk9e2xpbmV9PntsaW5lfTwvVGV4dD5cbiAgICAgICAgICApKX1cbiAgICAgICAgPC9MaXN0PlxuICAgICAgKSA6IG51bGx9XG4gICAgPC9BbGVydD5cbiAgKTtcbn1cblxuLyoqIFRoZSBkZWFsJ3MgSG91cmx5IHJhdGUgYW5kIEV4dHJhIGRpc2NvdW50ICU6IHBlb3BsZSB0eXBlIHRoZW0gaGVyZSwgSHViU3BvdCBzYXZlcyB0aGVtLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIERlYWxJbnB1dHMoKSB7XG4gIHJldHVybiA8Q3JtUHJvcGVydHlMaXN0IHByb3BlcnRpZXM9e1tkZWFsUHJvcHMucmF0ZSwgZGVhbFByb3BzLmV4dHJhXX0gZGlyZWN0aW9uPVwicm93XCIgLz47XG59XG5cbi8qIC0tLS0tLS0tLS0gSG91cnMgYnkga2luZCAtLS0tLS0tLS0tXG4gICBBcyB0aGUgZXN0aW1hdG9yIHNob3dzIHRoZW06IERlc2lnbiBvdmVyIEJ1aWxkIGluIG9uZSBuYXJyb3cgY29sdW1uLCBvciBvbmUga2luZCBhbG9uZS4gQSBjYXJkXG4gICBjYW4ndCBjb2xvdXIgdGV4dCwgc28gZWFjaCBmaWd1cmUgaXMgYSBzdGF0dXMgdGFnLCBhbmQgaXRzIGRvdCBzYXlzIHRoZSBraW5kLiAqL1xuXG5leHBvcnQgdHlwZSBIb3Vyc0tpbmQgPSBcImRlc2lnblwiIHwgXCJidWlsZFwiIHwgXCJjb250ZW50XCIgfCBcInByb2plY3RcIjtcblxuLyoqIFRoZSBraW5kcyBpbiB0aGUgb3JkZXIgdGhlIGVzdGltYXRvcidzIHRvdGFsIGxpc3RzIHRoZW0uICovXG5leHBvcnQgY29uc3QgaG91cnNLaW5kcyA9IFtcImRlc2lnblwiLCBcImJ1aWxkXCIsIFwiY29udGVudFwiLCBcInByb2plY3RcIl0gYXMgY29uc3Q7XG5cbmNvbnN0IGtpbmRWYXJpYW50ID0ge1xuICBkZXNpZ246IFwid2FybmluZ1wiLFxuICBidWlsZDogXCJkZWZhdWx0XCIsXG4gIGNvbnRlbnQ6IFwic3VjY2Vzc1wiLFxuICBwcm9qZWN0OiBcImluZm9cIixcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBraW5kTmFtZTogUmVjb3JkPEhvdXJzS2luZCwgc3RyaW5nPiA9IHtcbiAgZGVzaWduOiBcIkRlc2lnblwiLFxuICBidWlsZDogXCJCdWlsZFwiLFxuICBjb250ZW50OiBcIkNvbnRlbnRcIixcbiAgcHJvamVjdDogXCJQcm9qZWN0XCIsXG59O1xuXG4vKiogT25lIGZpZ3VyZSwgd2l0aCBpdHMga2luZCdzIGRvdC4gKi9cbmV4cG9ydCBmdW5jdGlvbiBGaWd1cmUoeyBraW5kLCB0ZXh0IH06IHsga2luZDogSG91cnNLaW5kOyB0ZXh0OiBzdHJpbmcgfSkge1xuICByZXR1cm4gPFN0YXR1c1RhZyB2YXJpYW50PXtraW5kVmFyaWFudFtraW5kXX0+e3RleHR9PC9TdGF0dXNUYWc+O1xufVxuXG4vKiogQSByb3cncyBob3VyczogRGVzaWduIG92ZXIgQnVpbGQsIG9yIGl0cyBvbmUga2luZC4gYHBsdXNgOiB3aGF0IGFkZGluZyBpdCB3b3VsZCBhZGQuXG4gICAgYGFsaWduYDogd2hlcmUgRGVzaWduIGFuZCBCdWlsZCBsaW5lIHVwLCBhdCB0aGVpciBlbmQgb3IgYXQgdGhlaXIgZG90cy4gKi9cbmV4cG9ydCBmdW5jdGlvbiBIb3Vycyh7XG4gIHNwbGl0LFxuICBraW5kLFxuICBwbHVzID0gZmFsc2UsXG4gIGFsaWduID0gXCJlbmRcIixcbn06IHtcbiAgc3BsaXQ6IFNwbGl0O1xuICBraW5kOiBIb3Vyc0tpbmQgfCBcIm5vbmVcIjtcbiAgcGx1cz86IGJvb2xlYW47XG4gIGFsaWduPzogXCJzdGFydFwiIHwgXCJlbmRcIjtcbn0pIHtcbiAgY29uc3QgdGV4dCA9IChob3VyczogbnVtYmVyKSA9PiBgJHtwbHVzID8gXCIrXCIgOiBcIlwifSR7aG91cnNUZXh0KGhvdXJzKX1gO1xuICBpZiAoa2luZCA9PT0gXCJub25lXCIpIHJldHVybiBudWxsO1xuICBpZiAoa2luZCA9PT0gXCJkZXNpZ25cIikge1xuICAgIHJldHVybiBzcGxpdC5kZXNpZ24gPiAwID8gPEZpZ3VyZSBraW5kPVwiZGVzaWduXCIgdGV4dD17dGV4dChzcGxpdC5kZXNpZ24pfSAvPiA6IG51bGw7XG4gIH1cbiAgaWYgKGtpbmQgIT09IFwiYnVpbGRcIikgcmV0dXJuIDxGaWd1cmUga2luZD17a2luZH0gdGV4dD17dGV4dChzcGxpdFtraW5kXSl9IC8+O1xuICAvKiBXaGF0IGFkZGluZyBpdCB3b3VsZCBhZGQgbGVhdmVzIG91dCBhIGtpbmQgaXQgYWRkcyBub3RoaW5nIHRvLCBhcyB0aGUgZXN0aW1hdG9yIGRvZXMgKi9cbiAgcmV0dXJuIChcbiAgICA8RmxleCBkaXJlY3Rpb249XCJjb2x1bW5cIiBhbGlnbj17YWxpZ259IGdhcD1cImZsdXNoXCI+XG4gICAgICB7c3BsaXQuZGVzaWduID4gMCA/IDxGaWd1cmUga2luZD1cImRlc2lnblwiIHRleHQ9e3RleHQoc3BsaXQuZGVzaWduKX0gLz4gOiBudWxsfVxuICAgICAgeyFwbHVzIHx8IHNwbGl0LmJ1aWxkID4gMCA/IDxGaWd1cmUga2luZD1cImJ1aWxkXCIgdGV4dD17dGV4dChzcGxpdC5idWlsZCl9IC8+IDogbnVsbH1cbiAgICA8L0ZsZXg+XG4gICk7XG59XG5cbi8qKiBcIlByb2plY3QgMTZoIMK3IERlc2lnbiAxOGggwrcgQnVpbGQgMjZoXCI6IGEgaGVhZCdzIHN1bXMsIGluIHRoZSBlc3RpbWF0b3IncyBvcmRlciBmb3IgaXQuICovXG5leHBvcnQgZnVuY3Rpb24gc3Vtc1RleHQoc3VtczogU3BsaXQsIGtpbmRzOiByZWFkb25seSBIb3Vyc0tpbmRbXSk6IHN0cmluZyB7XG4gIHJldHVybiBraW5kcy5tYXAoKGtpbmQpID0+IGAke2tpbmROYW1lW2tpbmRdfSAke2hvdXJzVGV4dChzdW1zW2tpbmRdKX1gKS5qb2luKFwiIMK3IFwiKTtcbn1cblxuLyoqIEhvdXJzIGJ5IGtpbmQsIHN1Y2ggYXMgdGhlIGVzdGltYXRlJ3MgYmVmb3JlIHRoZSBBSSBkaXNjb3VudCwgYXMgdGhlIGVzdGltYXRvcidzIHRvdGFsIGxpc3RzXG4gICAgdGhlbS4gQSBraW5kIHdpdGggbm8gaG91cnMgc3RheXMgb3V0LiAqL1xuZXhwb3J0IGZ1bmN0aW9uIEhvdXJzTGVnZW5kKHsgdG90YWxzIH06IHsgdG90YWxzOiBTcGxpdCB9KSB7XG4gIHJldHVybiAoXG4gICAgPElubGluZSBnYXA9XCJtZFwiIGFsaWduPVwiY2VudGVyXCI+XG4gICAgICB7aG91cnNLaW5kc1xuICAgICAgICAuZmlsdGVyKChraW5kKSA9PiB0b3RhbHNba2luZF0gPiAwKVxuICAgICAgICAubWFwKChraW5kKSA9PiAoXG4gICAgICAgICAgPEZpZ3VyZSBrZXk9e2tpbmR9IGtpbmQ9e2tpbmR9IHRleHQ9e2Ake2tpbmROYW1lW2tpbmRdfSAke2hvdXJzVGV4dCh0b3RhbHNba2luZF0pfWB9IC8+XG4gICAgICAgICkpfVxuICAgIDwvSW5saW5lPlxuICApO1xufVxuXG4vKiAtLS0tLS0tLS0tIFRoZSBob3VycyBicmVha2Rvd24gLS0tLS0tLS0tLSAqL1xuXG5jb25zdCBncm91cEtpbmQgPSAoaGVhZGluZzogc3RyaW5nKTogSG91cnNLaW5kID0+IHtcbiAgY29uc3QgbmFtZSA9IGhlYWRpbmcudG9Mb3dlckNhc2UoKTtcbiAgaWYgKG5hbWUuc3RhcnRzV2l0aChcImRlc2lnblwiKSkgcmV0dXJuIFwiZGVzaWduXCI7XG4gIGlmIChuYW1lLnN0YXJ0c1dpdGgoXCJjb250ZW50XCIpKSByZXR1cm4gXCJjb250ZW50XCI7XG4gIGlmIChuYW1lLnN0YXJ0c1dpdGgoXCJwcm9qZWN0XCIpKSByZXR1cm4gXCJwcm9qZWN0XCI7XG4gIHJldHVybiBcImJ1aWxkXCI7XG59O1xuXG4vKiBBIGdyb3VwJ3MgbGluZXMgc3RhcnQgdW5kZXIgaXRzIGhlYWRpbmcncyBuYW1lLCBhZnRlciB0aGUgZG90LiBBIGNlbGwgaGFzIG5vIHBhZGRpbmcgb2YgaXRzXG4gICBvd24gdG8gc2V0LCBzbyB0aGUgaW5kZW50IGlzIGFuIGVtIHNwYWNlIGFuZCBhIHF1YXJ0ZXIgZW0gc3BhY2UsIHdoaWNoIEhUTUwga2VlcHMgYXQgdGhlIHN0YXJ0XG4gICBvZiBhIGxpbmUsIHdoZXJlIGl0IGRyb3BzIG9yZGluYXJ5IHNwYWNlcyAqL1xuY29uc3QgbGluZUluZGVudCA9IFwi4oCD4oCFXCI7XG5cbi8qKiBUaGUgZXN0aW1hdGUncyBob3VycywgbGluZSBieSBsaW5lLCBhcyB0aGUgZXN0aW1hdG9yJ3MgSG91cnMgYnJlYWtkb3duLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIEJyZWFrZG93bih7IHZpZXcgfTogeyB2aWV3OiBFc3RpbWF0ZVZpZXcgfSkge1xuICBjb25zdCB7IGJyZWFrZG93biB9ID0gdmlldztcbiAgLyogSW5saW5lOiBhIFRleHQgb24gaXRzIG93biBpcyBhIHBhcmFncmFwaCwgYW5kIGl0cyBib3R0b20gbWFyZ2luIG1ha2VzIGEgdGFibGUgcm93IHRhbGxlciAqL1xuICBjb25zdCBib2xkID0gKHRleHQ6IHN0cmluZykgPT4gKFxuICAgIDxUZXh0IGlubGluZSBmb3JtYXQ9e3sgZm9udFdlaWdodDogXCJib2xkXCIgfX0+XG4gICAgICB7dGV4dH1cbiAgICA8L1RleHQ+XG4gICk7XG4gIHJldHVybiAoXG4gICAgPEJveD5cbiAgICAgIDxUZXh0IGZvcm1hdD17eyBmb250V2VpZ2h0OiBcImJvbGRcIiB9fT57YnJlYWtkb3duLnRpdGxlfTwvVGV4dD5cbiAgICAgIDxUYWJsZSBib3JkZXJlZD17ZmFsc2V9IGRlbnNpdHk9XCJjb25kZW5zZWRcIj5cbiAgICAgICAgPFRhYmxlQm9keT5cbiAgICAgICAgICB7YnJlYWtkb3duLmdyb3Vwcy5mbGF0TWFwKChncm91cCkgPT4gW1xuICAgICAgICAgICAgPFRhYmxlUm93IGtleT17Z3JvdXAuaGVhZGluZ30+XG4gICAgICAgICAgICAgIDxUYWJsZUNlbGw+XG4gICAgICAgICAgICAgICAgPEZpZ3VyZSBraW5kPXtncm91cEtpbmQoZ3JvdXAuaGVhZGluZyl9IHRleHQ9e2dyb3VwLmhlYWRpbmd9IC8+XG4gICAgICAgICAgICAgIDwvVGFibGVDZWxsPlxuICAgICAgICAgICAgICA8VGFibGVDZWxsIGFsaWduPVwicmlnaHRcIiB3aWR0aD1cIm1pblwiPlxuICAgICAgICAgICAgICAgIHtib2xkKGdyb3VwLmhvdXJzKX1cbiAgICAgICAgICAgICAgPC9UYWJsZUNlbGw+XG4gICAgICAgICAgICA8L1RhYmxlUm93PixcbiAgICAgICAgICAgIC4uLmdyb3VwLmxpbmVzLm1hcCgobGluZSkgPT4gKFxuICAgICAgICAgICAgICA8VGFibGVSb3cga2V5PXtgJHtncm91cC5oZWFkaW5nfSAke2xpbmUubmFtZX1gfT5cbiAgICAgICAgICAgICAgICA8VGFibGVDZWxsPntgJHtsaW5lSW5kZW50fSR7bGluZS5uYW1lfWB9PC9UYWJsZUNlbGw+XG4gICAgICAgICAgICAgICAgPFRhYmxlQ2VsbCBhbGlnbj1cInJpZ2h0XCIgd2lkdGg9XCJtaW5cIj5cbiAgICAgICAgICAgICAgICAgIHtsaW5lLmhvdXJzID09PSBcImluY2x1ZGVkXCIgPyAoXG4gICAgICAgICAgICAgICAgICAgIDxUZXh0IGlubGluZSB2YXJpYW50PVwibWljcm9jb3B5XCI+XG4gICAgICAgICAgICAgICAgICAgICAgaW5jbHVkZWRcbiAgICAgICAgICAgICAgICAgICAgPC9UZXh0PlxuICAgICAgICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgICAgICAgbGluZS5ob3Vyc1xuICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICA8L1RhYmxlQ2VsbD5cbiAgICAgICAgICAgICAgPC9UYWJsZVJvdz5cbiAgICAgICAgICAgICkpLFxuICAgICAgICAgIF0pfVxuICAgICAgICAgIHticmVha2Rvd24uZGlzY291bnQgPyAoXG4gICAgICAgICAgICA8PlxuICAgICAgICAgICAgICA8VGFibGVSb3c+XG4gICAgICAgICAgICAgICAgPFRhYmxlQ2VsbD5CZWZvcmUgdGhlIEFJIGRpc2NvdW50PC9UYWJsZUNlbGw+XG4gICAgICAgICAgICAgICAgPFRhYmxlQ2VsbCBhbGlnbj1cInJpZ2h0XCIgd2lkdGg9XCJtaW5cIj5cbiAgICAgICAgICAgICAgICAgIHtob3Vyc1RleHQodmlldy5ob3Vycyl9XG4gICAgICAgICAgICAgICAgPC9UYWJsZUNlbGw+XG4gICAgICAgICAgICAgIDwvVGFibGVSb3c+XG4gICAgICAgICAgICAgIDxUYWJsZVJvdz5cbiAgICAgICAgICAgICAgICA8VGFibGVDZWxsPnticmVha2Rvd24uZGlzY291bnQubmFtZX08L1RhYmxlQ2VsbD5cbiAgICAgICAgICAgICAgICA8VGFibGVDZWxsIGFsaWduPVwicmlnaHRcIiB3aWR0aD1cIm1pblwiPlxuICAgICAgICAgICAgICAgICAge2JyZWFrZG93bi5kaXNjb3VudC5ob3Vyc31cbiAgICAgICAgICAgICAgICA8L1RhYmxlQ2VsbD5cbiAgICAgICAgICAgICAgPC9UYWJsZVJvdz5cbiAgICAgICAgICAgIDwvPlxuICAgICAgICAgICkgOiBudWxsfVxuICAgICAgICAgIDxUYWJsZVJvdz5cbiAgICAgICAgICAgIDxUYWJsZUNlbGw+e2JvbGQoXCJUb3RhbFwiKX08L1RhYmxlQ2VsbD5cbiAgICAgICAgICAgIDxUYWJsZUNlbGwgYWxpZ249XCJyaWdodFwiIHdpZHRoPVwibWluXCI+XG4gICAgICAgICAgICAgIHtib2xkKGJyZWFrZG93bi50b3RhbCl9XG4gICAgICAgICAgICA8L1RhYmxlQ2VsbD5cbiAgICAgICAgICA8L1RhYmxlUm93PlxuICAgICAgICA8L1RhYmxlQm9keT5cbiAgICAgIDwvVGFibGU+XG4gICAgPC9Cb3g+XG4gICk7XG59XG5cbi8qIC0tLS0tLS0tLS0gVGhlIHF1b3RlJ3MgcHJldmlldyAtLS0tLS0tLS0tICovXG5cbi8qIEVhY2ggVGV4dCBpbiBhIHRhYmxlIGNlbGwgaXMgaW5saW5lOiBhcyBhIHBhcmFncmFwaCwgaXRzIGJvdHRvbSBtYXJnaW4gbWFrZXMgdGhlIHJvdyB0YWxsZXIgYW5kXG4gICBsaWZ0cyB0aGUgdGV4dCBvZmYgdGhlIHJvdydzIG1pZGRsZSAqL1xuY29uc3QgVG90YWxSb3cgPSAoeyBsYWJlbCwgdmFsdWUsIGJvbGQgfTogeyBsYWJlbDogc3RyaW5nOyB2YWx1ZTogc3RyaW5nOyBib2xkPzogYm9vbGVhbiB9KSA9PiAoXG4gIDxUYWJsZVJvdz5cbiAgICA8VGFibGVDZWxsIGNvbFNwYW49ezR9PlxuICAgICAge2JvbGQgPyAoXG4gICAgICAgIDxUZXh0IGlubGluZSBmb3JtYXQ9e3sgZm9udFdlaWdodDogXCJib2xkXCIgfX0+XG4gICAgICAgICAge2xhYmVsfVxuICAgICAgICA8L1RleHQ+XG4gICAgICApIDogKFxuICAgICAgICBsYWJlbFxuICAgICAgKX1cbiAgICA8L1RhYmxlQ2VsbD5cbiAgICA8VGFibGVDZWxsIGFsaWduPVwicmlnaHRcIj5cbiAgICAgIHtib2xkID8gKFxuICAgICAgICA8VGV4dCBpbmxpbmUgZm9ybWF0PXt7IGZvbnRXZWlnaHQ6IFwiYm9sZFwiIH19PlxuICAgICAgICAgIHt2YWx1ZX1cbiAgICAgICAgPC9UZXh0PlxuICAgICAgKSA6IChcbiAgICAgICAgdmFsdWVcbiAgICAgICl9XG4gICAgPC9UYWJsZUNlbGw+XG4gIDwvVGFibGVSb3c+XG4pO1xuXG4vKiogVGhlIHByZXZpZXcncyByb3dzOiBhIGhlYWRpbmcgd2hlcmUgYSBncm91cCBzdGFydHMsIG5vdGVzIGFjcm9zcyB0aGUgdGFibGUsIGxpbmVzIHdpdGggdGhlaXJcbiAgICBmaWd1cmVzIHJpZ2h0LWFsaWduZWQuICovXG5mdW5jdGlvbiBwcmV2aWV3Um93cyhsaW5lczogcmVhZG9ubHkgUHJldmlld0xpbmVbXSkge1xuICBjb25zdCByb3dzOiBKU1guRWxlbWVudFtdID0gW107XG4gIGxldCBncm91cCA9IFwiXCI7XG4gIGxldCBieUhhbmQgPSBmYWxzZTtcbiAgbGluZXMuZm9yRWFjaCgobGluZSwgaW5kZXgpID0+IHtcbiAgICBjb25zdCBrZXkgPSBgJHtpbmRleH0gJHtsaW5lLm5hbWV9YDtcbiAgICBjb25zdCBoZWFkaW5nID0gbGluZS5ieUhhbmQgPyBcIkFkZGVkIHRvIHRoZSBkZWFsIGJ5IGhhbmRcIiA6IGxpbmUuZ3JvdXA7XG4gICAgaWYgKGhlYWRpbmcgJiYgaGVhZGluZyAhPT0gZ3JvdXAgJiYgIShsaW5lLmJ5SGFuZCAmJiBieUhhbmQpKSB7XG4gICAgICByb3dzLnB1c2goXG4gICAgICAgIDxUYWJsZVJvdyBrZXk9e2Ake2tleX0gaGVhZGB9PlxuICAgICAgICAgIDxUYWJsZUNlbGwgY29sU3Bhbj17NX0+XG4gICAgICAgICAgICA8VGV4dFxuICAgICAgICAgICAgICBpbmxpbmVcbiAgICAgICAgICAgICAgZm9ybWF0PXt7IGZvbnRXZWlnaHQ6IFwiYm9sZFwiLCB0ZXh0VHJhbnNmb3JtOiBcInVwcGVyY2FzZVwiIH19XG4gICAgICAgICAgICAgIHZhcmlhbnQ9XCJtaWNyb2NvcHlcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICB7aGVhZGluZ31cbiAgICAgICAgICAgIDwvVGV4dD5cbiAgICAgICAgICA8L1RhYmxlQ2VsbD5cbiAgICAgICAgPC9UYWJsZVJvdz4sXG4gICAgICApO1xuICAgIH1cbiAgICBncm91cCA9IGhlYWRpbmc7XG4gICAgYnlIYW5kID0gbGluZS5ieUhhbmQ7XG4gICAgY29uc3Qgbm90ZSA9ICFsaW5lLmJ5SGFuZCAmJiAhbGluZS5pbmNsdWRlZCAmJiBsaW5lLnByaWNlID09PSAwO1xuICAgIGlmIChub3RlKSB7XG4gICAgICByb3dzLnB1c2goXG4gICAgICAgIDxUYWJsZVJvdyBrZXk9e2tleX0+XG4gICAgICAgICAgPFRhYmxlQ2VsbCBjb2xTcGFuPXs1fT5cbiAgICAgICAgICAgIDxUZXh0IGlubGluZSB2YXJpYW50PVwibWljcm9jb3B5XCI+XG4gICAgICAgICAgICAgIHtsaW5lLnNob3J0fVxuICAgICAgICAgICAgPC9UZXh0PlxuICAgICAgICAgIDwvVGFibGVDZWxsPlxuICAgICAgICA8L1RhYmxlUm93PixcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHJvd3MucHVzaChcbiAgICAgIDxUYWJsZVJvdyBrZXk9e2tleX0+XG4gICAgICAgIDxUYWJsZUNlbGw+e2xpbmUuc2hvcnR9PC9UYWJsZUNlbGw+XG4gICAgICAgIDxUYWJsZUNlbGwgYWxpZ249XCJyaWdodFwiIHdpZHRoPVwibWluXCI+XG4gICAgICAgICAge2xpbmUuaW5jbHVkZWQgPyBcIlwiIDogU3RyaW5nKGxpbmUucXVhbnRpdHkpfVxuICAgICAgICA8L1RhYmxlQ2VsbD5cbiAgICAgICAgPFRhYmxlQ2VsbCBhbGlnbj1cInJpZ2h0XCIgd2lkdGg9XCJtaW5cIj5cbiAgICAgICAgICB7bGluZS5pbmNsdWRlZCA/IFwiXCIgOiBtb25leShsaW5lLnByaWNlLCBudWxsKX1cbiAgICAgICAgPC9UYWJsZUNlbGw+XG4gICAgICAgIDxUYWJsZUNlbGwgYWxpZ249XCJyaWdodFwiIHdpZHRoPVwibWluXCI+XG4gICAgICAgICAge2xpbmUuZGlzY291bnRQZXJjZW50XG4gICAgICAgICAgICA/IGAke2xpbmUuZGlzY291bnRQZXJjZW50fSVgXG4gICAgICAgICAgICA6IGxpbmUuZGlzY291bnRBbW91bnRcbiAgICAgICAgICAgICAgPyBgJHttb25leShsaW5lLmRpc2NvdW50QW1vdW50LCBudWxsKX0gZWFjaGBcbiAgICAgICAgICAgICAgOiBcIlwifVxuICAgICAgICA8L1RhYmxlQ2VsbD5cbiAgICAgICAgPFRhYmxlQ2VsbCBhbGlnbj1cInJpZ2h0XCIgd2lkdGg9XCJtaW5cIj5cbiAgICAgICAgICB7bGluZS5pbmNsdWRlZCA/IChcbiAgICAgICAgICAgIDxUZXh0IGlubGluZSB2YXJpYW50PVwibWljcm9jb3B5XCI+XG4gICAgICAgICAgICAgIGluY2x1ZGVkXG4gICAgICAgICAgICA8L1RleHQ+XG4gICAgICAgICAgKSA6IChcbiAgICAgICAgICAgIG1vbmV5KGxpbmUuYW1vdW50LCBudWxsKVxuICAgICAgICAgICl9XG4gICAgICAgIDwvVGFibGVDZWxsPlxuICAgICAgPC9UYWJsZVJvdz4sXG4gICAgKTtcbiAgfSk7XG4gIHJldHVybiByb3dzO1xufVxuXG4vKiogVGhlIGRlYWwncyByYXRlIGFuZCBleHRyYSBkaXNjb3VudCwgYW5kIHRoZSBkcmFmdCBxdW90ZSdzIGxpbmVzIGJlZm9yZSBpdCBpcyBtYWRlOiB0aGVcbiAgICBlc3RpbWF0ZSdzIGJ5IGdyb3VwLCB0aGVuIHRoZSBvbmVzIHBlb3BsZSBhZGRlZCB0byB0aGUgZGVhbCwgYXMgdGhlIHF1b3RlIHdpbGwgbGlzdCB0aGVtLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIFF1b3RlVGFiKHsgY29kZSwgZGVhbCB9OiB7IGNvZGU6IHN0cmluZzsgZGVhbDogRGVhbCB9KSB7XG4gIGNvbnN0IGN1cnJlbmN5ID0gZGVhbC5jdXJyZW5jeTtcbiAgY29uc3QgW3JlZnJlc2hpbmcsIHNldFJlZnJlc2hpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBwcmV2aWV3ID0gZGVhbFByZXZpZXcoY29kZSwgZGVhbCk7XG4gIGNvbnN0IGJ5SGFuZCA9IHByZXZpZXcub2sgPyBwcmV2aWV3LmxpbmVzLmZpbHRlcigobGluZSkgPT4gbGluZS5ieUhhbmQpLmxlbmd0aCA6IDA7XG4gIHJldHVybiAoXG4gICAgPEZsZXggZGlyZWN0aW9uPVwiY29sdW1uXCIgZ2FwPVwic21cIj5cbiAgICAgIDxEZWFsSW5wdXRzIC8+XG4gICAgICB7IXByZXZpZXcub2sgPyAoXG4gICAgICAgIDxBbGVydCB0aXRsZT1cIk5vIHF1b3RlIHlldFwiIHZhcmlhbnQ9XCJpbmZvXCI+XG4gICAgICAgICAge3ByZXZpZXcucHJvYmxlbX1cbiAgICAgICAgPC9BbGVydD5cbiAgICAgICkgOiAoXG4gICAgICAgIDw+XG4gICAgICAgICAgPEZsZXggZGlyZWN0aW9uPVwicm93XCIganVzdGlmeT1cImJldHdlZW5cIiBhbGlnbj1cImNlbnRlclwiIGdhcD1cInNtXCIgd3JhcD1cIndyYXBcIj5cbiAgICAgICAgICAgIDxCb3g+XG4gICAgICAgICAgICAgIDxUZXh0IGZvcm1hdD17eyBmb250V2VpZ2h0OiBcImJvbGRcIiB9fT57cHJldmlldy50aXRsZX08L1RleHQ+XG4gICAgICAgICAgICAgIDxUZXh0IHZhcmlhbnQ9XCJtaWNyb2NvcHlcIj5cbiAgICAgICAgICAgICAgICBUaGUgZHJhZnQgcXVvdGUncyBsaW5lcywgYmVmb3JlIGl0IGlzIG1hZGUue1wiIFwifVxuICAgICAgICAgICAgICAgIHtkZWFsLmxpbmVzTG9hZGluZ1xuICAgICAgICAgICAgICAgICAgPyBcIlJlYWRpbmcgdGhlIGRlYWwncyBsaW5lIGl0ZW1z4oCmXCJcbiAgICAgICAgICAgICAgICAgIDogYnlIYW5kID09PSAxXG4gICAgICAgICAgICAgICAgICAgID8gXCIxIGxpbmUgYWRkZWQgdG8gdGhlIGRlYWwgYnkgaGFuZCBnb2VzIGluIGFzIGl0IGlzLlwiXG4gICAgICAgICAgICAgICAgICAgIDogYnlIYW5kID4gMVxuICAgICAgICAgICAgICAgICAgICAgID8gYCR7YnlIYW5kfSBsaW5lcyBhZGRlZCB0byB0aGUgZGVhbCBieSBoYW5kIGdvIGluIGFzIHRoZXkgYXJlLmBcbiAgICAgICAgICAgICAgICAgICAgICA6IFwiTm8gbGluZXMgYWRkZWQgdG8gdGhlIGRlYWwgYnkgaGFuZC5cIn1cbiAgICAgICAgICAgICAgICB7ZGVhbC5tb3JlTGluZXNcbiAgICAgICAgICAgICAgICAgID8gXCIgVGhlIGRlYWwgaGFzIG92ZXIgMTAwIGxpbmUgaXRlbXM6IHRoaXMgc2hvd3MgdGhlIGZpcnN0IDEwMC5cIlxuICAgICAgICAgICAgICAgICAgOiBcIlwifVxuICAgICAgICAgICAgICA8L1RleHQ+XG4gICAgICAgICAgICA8L0JveD5cbiAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgdmFyaWFudD1cInNlY29uZGFyeVwiXG4gICAgICAgICAgICAgIGRpc2FibGVkPXtyZWZyZXNoaW5nfVxuICAgICAgICAgICAgICBvbkNsaWNrPXthc3luYyAoKSA9PiB7XG4gICAgICAgICAgICAgICAgc2V0UmVmcmVzaGluZyh0cnVlKTtcbiAgICAgICAgICAgICAgICBhd2FpdCBkZWFsLnJlZmV0Y2goKTtcbiAgICAgICAgICAgICAgICBzZXRSZWZyZXNoaW5nKGZhbHNlKTtcbiAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge3JlZnJlc2hpbmcgPyBcIlJlYWRpbmfigKZcIiA6IFwiUmVhZCB0aGUgZGVhbCBhZ2FpblwifVxuICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgPC9GbGV4PlxuICAgICAgICAgIDxUYWJsZSBib3JkZXJlZD17ZmFsc2V9IGRlbnNpdHk9XCJjb25kZW5zZWRcIj5cbiAgICAgICAgICAgIDxUYWJsZUhlYWQ+XG4gICAgICAgICAgICAgIDxUYWJsZVJvdz5cbiAgICAgICAgICAgICAgICA8VGFibGVIZWFkZXI+TGluZTwvVGFibGVIZWFkZXI+XG4gICAgICAgICAgICAgICAgPFRhYmxlSGVhZGVyIGFsaWduPVwicmlnaHRcIiB3aWR0aD1cIm1pblwiPlxuICAgICAgICAgICAgICAgICAgUXR5XG4gICAgICAgICAgICAgICAgPC9UYWJsZUhlYWRlcj5cbiAgICAgICAgICAgICAgICA8VGFibGVIZWFkZXIgYWxpZ249XCJyaWdodFwiIHdpZHRoPVwibWluXCI+XG4gICAgICAgICAgICAgICAgICBQcmljZVxuICAgICAgICAgICAgICAgIDwvVGFibGVIZWFkZXI+XG4gICAgICAgICAgICAgICAgPFRhYmxlSGVhZGVyIGFsaWduPVwicmlnaHRcIiB3aWR0aD1cIm1pblwiPlxuICAgICAgICAgICAgICAgICAgRGlzY291bnRcbiAgICAgICAgICAgICAgICA8L1RhYmxlSGVhZGVyPlxuICAgICAgICAgICAgICAgIDxUYWJsZUhlYWRlciBhbGlnbj1cInJpZ2h0XCIgd2lkdGg9XCJtaW5cIj5cbiAgICAgICAgICAgICAgICAgIEFtb3VudFxuICAgICAgICAgICAgICAgIDwvVGFibGVIZWFkZXI+XG4gICAgICAgICAgICAgIDwvVGFibGVSb3c+XG4gICAgICAgICAgICA8L1RhYmxlSGVhZD5cbiAgICAgICAgICAgIDxUYWJsZUJvZHk+XG4gICAgICAgICAgICAgIHtwcmV2aWV3Um93cyhwcmV2aWV3LmxpbmVzKX1cbiAgICAgICAgICAgICAge2J5SGFuZCA+IDAgPyAoXG4gICAgICAgICAgICAgICAgPD5cbiAgICAgICAgICAgICAgICAgIDxUb3RhbFJvdyBsYWJlbD1cIlRoZSBlc3RpbWF0ZVwiIHZhbHVlPXttb25leShwcmV2aWV3LmVzdGltYXRlVG90YWwsIG51bGwpfSAvPlxuICAgICAgICAgICAgICAgICAgPFRvdGFsUm93IGxhYmVsPVwiQWRkZWQgYnkgaGFuZFwiIHZhbHVlPXttb25leShwcmV2aWV3LmFkZGVkVG90YWwsIG51bGwpfSAvPlxuICAgICAgICAgICAgICAgIDwvPlxuICAgICAgICAgICAgICApIDogbnVsbH1cbiAgICAgICAgICAgICAgey8qIFRoZSBjdXJyZW5jeSBpbiB0aGUgbGFiZWw6IGluIHRoZSBmaWd1cmUsIGl0IHdvdWxkIHdpZGVuIHRoZSBBbW91bnQgY29sdW1uLFxuICAgICAgICAgICAgICAgICAgYW5kIHRoZSB0YWJsZSB3b3VsZCBzY3JvbGwgaW4gYSBjYXJkIG9mIDU0MHB4ICovfVxuICAgICAgICAgICAgICA8VG90YWxSb3dcbiAgICAgICAgICAgICAgICBsYWJlbD17Y3VycmVuY3kgPyBgVG90YWwgKCR7Y3VycmVuY3l9KWAgOiBcIlRvdGFsXCJ9XG4gICAgICAgICAgICAgICAgdmFsdWU9e21vbmV5KHByZXZpZXcudG90YWwsIG51bGwpfVxuICAgICAgICAgICAgICAgIGJvbGRcbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvVGFibGVCb2R5PlxuICAgICAgICAgIDwvVGFibGU+XG4gICAgICAgIDwvPlxuICAgICAgKX1cbiAgICA8L0ZsZXg+XG4gICk7XG59XG5cbi8qIC0tLS0tLS0tLS0gU3RhdHVzIGFuZCBzZXR1cCAtLS0tLS0tLS0tICovXG5cbi8qKiBBIG1lc3NhZ2UgYXMgYSBjb2xvdXJlZCB0YWc6IGdyZWVuIGRvbmUsIHllbGxvdyB0byBkbywgcmVkIGZhaWxlZDsgd2h5IG9uIGhvdmVyLiBEb3RzIGFyZSBmb3JcbiAgICBraW5kcyBvZiBob3VycyBvbmx5LCBzbyBhIG1lc3NhZ2UgbmV2ZXIgbG9va3MgbGlrZSBvbmUuICovXG5leHBvcnQgZnVuY3Rpb24gTWVzc2FnZVRhZyh7IHN0YXRlIH06IHsgc3RhdGU6IFN0ZXBTdGF0ZSB9KSB7XG4gIHJldHVybiBzdGF0ZS53aHkgPyAoXG4gICAgLyogQSBUb29sdGlwIHRha2VzIG9uZSBjaGlsZDogb25lIHN0cmluZyAqL1xuICAgIDxUYWcgdmFyaWFudD17c3RhdGUudG9uZX0gb3ZlcmxheT17PFRvb2x0aXAgcGxhY2VtZW50PVwiYm90dG9tXCI+e3N0YXRlLndoeX08L1Rvb2x0aXA+fT5cbiAgICAgIHtgJHtzdGF0ZS50aXRsZX0g4pOYYH1cbiAgICA8L1RhZz5cbiAgKSA6IChcbiAgICA8VGFnIHZhcmlhbnQ9e3N0YXRlLnRvbmV9PntzdGF0ZS50aXRsZX08L1RhZz5cbiAgKTtcbn1cblxuLyogLS0tLS0tLS0tLSBUaGUgdG9wIG9mIGJvdGggY2FyZHM6IHRoZSBob3VycyBieSBraW5kLCBhbmQgdGhlIHdvcmsncyB0aHJlZSBzdGVwcyAtLS0tLS0tLS0tICovXG5cbi8qKiBBIHN0ZXAncyBib3gsIGluIHpvbmVzIHNwbGl0IGJ5IGxpbmVzOiBpdHMgbmFtZSBhbmQgYSB0YWcsIGl0cyBmaWd1cmUsIGl0cyBkZXRhaWxzLCB0aGVuIGl0c1xuICAgIGJ1dHRvbnMuIEV2ZXJ5IGJveCBoYXMgYSB0YWcsIGFsd2F5cyB1bmRlciBpdHMgbmFtZSAoYm94IDEgdGhlIHBhY2thZ2UpOiBiZXNpZGUgaXQsIGEgc2hvcnQgdGFnXG4gICAgd291bGQgZml0IGluIG9uZSBib3ggYW5kIGEgbG9uZyBvbmUgd3JhcCBpbiB0aGUgbmV4dCwgYW5kIHRoZSBmaXJzdCBsaW5lcyB3b3VsZCBub3QgbWVldC4gQVxuICAgIFRpbGUncyBjb250ZW50IGNhbid0IGZpbGwgdGhlIFRpbGUncyBoZWlnaHQsIHNvIHRoZSBidXR0b25zIGZvbGxvdyB0aGUgY29udGVudCwgbm90IHRoZSBib3gnc1xuICAgIGJvdHRvbS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBTdGVwQm94KHtcbiAgc3RlcCxcbiAgdGl0bGUsXG4gIG1lc3NhZ2UsXG4gIGZpZ3VyZSxcbiAgZGV0YWlscyxcbiAgYnV0dG9ucyxcbn06IHtcbiAgc3RlcDogbnVtYmVyO1xuICB0aXRsZTogc3RyaW5nO1xuICBtZXNzYWdlPzogUmVhY3ROb2RlO1xuICBmaWd1cmU6IFJlYWN0Tm9kZTtcbiAgZGV0YWlscz86IFJlYWN0Tm9kZTtcbiAgYnV0dG9uczogUmVhY3ROb2RlO1xufSkge1xuICByZXR1cm4gKFxuICAgIDxUaWxlIGNvbXBhY3Q+XG4gICAgICA8RmxleCBkaXJlY3Rpb249XCJjb2x1bW5cIiBnYXA9XCJtZFwiPlxuICAgICAgICA8RmxleCBkaXJlY3Rpb249XCJjb2x1bW5cIiBnYXA9XCJzbVwiPlxuICAgICAgICAgIDxGbGV4IGRpcmVjdGlvbj1cImNvbHVtblwiIGdhcD1cInhzXCIgYWxpZ249XCJzdGFydFwiPlxuICAgICAgICAgICAgPFN0ZXBIZWFkIHN0ZXA9e3N0ZXB9IHRpdGxlPXt0aXRsZX0gLz5cbiAgICAgICAgICAgIHttZXNzYWdlfVxuICAgICAgICAgIDwvRmxleD5cbiAgICAgICAgICA8RGl2aWRlciBzaXplPVwiZXh0cmEtc21hbGxcIiAvPlxuICAgICAgICAgIHtmaWd1cmV9XG4gICAgICAgICAgPERpdmlkZXIgc2l6ZT1cImV4dHJhLXNtYWxsXCIgLz5cbiAgICAgICAgICB7ZGV0YWlscyA/IChcbiAgICAgICAgICAgIDxGbGV4IGRpcmVjdGlvbj1cImNvbHVtblwiIGdhcD1cInNtXCIgYWxpZ249XCJzdGFydFwiPlxuICAgICAgICAgICAgICB7ZGV0YWlsc31cbiAgICAgICAgICAgIDwvRmxleD5cbiAgICAgICAgICApIDogbnVsbH1cbiAgICAgICAgPC9GbGV4PlxuICAgICAgICB7YnV0dG9uc31cbiAgICAgIDwvRmxleD5cbiAgICA8L1RpbGU+XG4gICk7XG59XG5cbi8qKiBUaGUgdGhyZWUgc3RlcCBib3hlcywgaW4gZXF1YWwgY29sdW1ucyBvZiBhdCBsZWFzdCAxODBweCwgdGhlIHJvb20gYSBib3gncyB3aWRlc3QgYnV0dG9uLFxuICAgIHRhZyBhbmQgcXVvdGUgdG90YWwgbmVlZDogdGhyZWUgaW4gYSByb3cgZnJvbSBhIGNhcmQgb2YgNTY0cHggKGEgMTQ0MHB4IHdpbmRvdyBnaXZlcyA4MTdweCxcbiAgICA1MzZweCB3aXRoIHRoZSByaWdodCBzaWRlYmFyIG9wZW4pLCBlbHNlIHR3bywgYW5kIHRoZSB0aGlyZCB1bmRlciB0aGUgZmlyc3QuICovXG5leHBvcnQgZnVuY3Rpb24gU3RlcFJvdyh7IGNoaWxkcmVuIH06IHsgY2hpbGRyZW46IFJlYWN0Tm9kZSB9KSB7XG4gIHJldHVybiAoXG4gICAgPEF1dG9HcmlkIGNvbHVtbldpZHRoPXsxODB9IGZsZXhpYmxlIGdhcD1cInNtXCI+XG4gICAgICB7Y2hpbGRyZW59XG4gICAgPC9BdXRvR3JpZD5cbiAgKTtcbn1cblxuLyoqIFwiMS4gRXN0aW1hdGVcIjogdGhlIHN0ZXBzIGFyZSBkb25lIGluIHRoaXMgb3JkZXIuICovXG5mdW5jdGlvbiBTdGVwSGVhZCh7IHN0ZXAsIHRpdGxlIH06IHsgc3RlcDogbnVtYmVyOyB0aXRsZTogc3RyaW5nIH0pIHtcbiAgcmV0dXJuIDxUZXh0IGlubGluZSBmb3JtYXQ9e3sgZm9udFdlaWdodDogXCJkZW1pYm9sZFwiIH19PntgJHtzdGVwfS4gJHt0aXRsZX1gfTwvVGV4dD47XG59XG5cbi8qKiBBIHRvdGFsOiBpdHMgbGFiZWwsIHRoZSBmaWd1cmUsIGFuZCBpdHMgY2hhbmdlIHNpbmNlIHRoZSBzYXZlIHVuZGVyIGl0LiBMZWZ0LWFsaWduZWQgYXMgdGhlXG4gICAgcmVzdCBvZiB0aGUgYm94OiBIdWJTcG90J3MgU3RhdGlzdGljcyBjZW50cmVzIGl0cyBmaWd1cmVzIGFuZCBhZGRzIHNwYWNlIHVuZGVyIHRoZW0uICovXG5leHBvcnQgZnVuY3Rpb24gVG90YWwoe1xuICBsYWJlbCxcbiAgdmFsdWUsXG4gIGNoaWxkcmVuLFxufToge1xuICBsYWJlbDogc3RyaW5nO1xuICB2YWx1ZTogc3RyaW5nO1xuICBjaGlsZHJlbj86IFJlYWN0Tm9kZTtcbn0pIHtcbiAgcmV0dXJuIChcbiAgICA8RmxleCBkaXJlY3Rpb249XCJjb2x1bW5cIiBnYXA9XCJmbHVzaFwiIGFsaWduPVwic3RhcnRcIj5cbiAgICAgIDxUZXh0IGlubGluZSB2YXJpYW50PVwibWljcm9jb3B5XCI+XG4gICAgICAgIHtsYWJlbH1cbiAgICAgIDwvVGV4dD5cbiAgICAgIDxIZWFkaW5nIGlubGluZT57dmFsdWV9PC9IZWFkaW5nPlxuICAgICAge2NoaWxkcmVufVxuICAgIDwvRmxleD5cbiAgKTtcbn1cblxuLyoqIEhvdyBmYXIgdGhlIGVzdGltYXRlIG9uIHNjcmVlbiBpcyBmcm9tIHRoZSBvbmUgc2F2ZWQgb24gdGhlIGRlYWwsIGFsd2F5cyBvbmUgbGluZSwgc28gdGhlIGJveFxuICAgIGtlZXBzIGl0cyBoZWlnaHQuIFRleHQgY2FuJ3QgdGFrZSBhIGNvbG91ciwgYW4gaWNvbiBjYW46IGEgeWVsbG93IGFycm93IHdoaWxlIHRoZSBjaGFuZ2UgaXMgbm90XG4gICAgc2F2ZWQgKHllbGxvdzogc29tZXRoaW5nIHRvIGRvLCBhcyB0aGUgXCJVbnNhdmVkIGNoYW5nZXNcIiB0YWcpLCBhIGdyZWVuIHRpY2sgd2hlbiB0aGVcbiAgICBzYXZlIGhhcyBpdC4gSHViU3BvdCdzIFN0YXRpc3RpY3NUcmVuZCBvdXRzaWRlIFN0YXRpc3RpY3MgcHV0cyBpdHMgYXJyb3cgb24gYSBsaW5lIG9mIGl0cyBvd24uICovXG5leHBvcnQgZnVuY3Rpb24gU2luY2VTYXZlKHtcbiAgY2hhbmdlLFxuICB0ZXh0LFxuICBzYW1lLFxufToge1xuICBjaGFuZ2U6IG51bWJlciB8IG51bGw7XG4gIHRleHQ6IChhbW91bnQ6IG51bWJlcikgPT4gc3RyaW5nO1xuICBzYW1lOiBzdHJpbmc7XG59KSB7XG4gIGNvbnN0IHJvdW5kZWQgPSBjaGFuZ2UgPT09IG51bGwgPyBudWxsIDogTWF0aC5yb3VuZChjaGFuZ2UgKiAxMDApIC8gMTAwO1xuICBpZiAocm91bmRlZCA9PT0gbnVsbCkge1xuICAgIHJldHVybiAoXG4gICAgICA8VGV4dCBpbmxpbmUgdmFyaWFudD1cIm1pY3JvY29weVwiPlxuICAgICAgICBOb3RoaW5nIHNhdmVkIHlldFxuICAgICAgPC9UZXh0PlxuICAgICk7XG4gIH1cbiAgY29uc3QgaWNvbiA9XG4gICAgcm91bmRlZCA9PT0gMCA/IChcbiAgICAgIDxJY29uIG5hbWU9XCJjaGVja0NpcmNsZVwiIGNvbG9yPVwic3VjY2Vzc1wiIHNpemU9XCJzbVwiIHNjcmVlblJlYWRlclRleHQ9XCJTYXZlZDpcIiAvPlxuICAgICkgOiAoXG4gICAgICA8VW5zYXZlZEFycm93IHVwPXtyb3VuZGVkID4gMH0gLz5cbiAgICApO1xuICByZXR1cm4gKFxuICAgIDxGbGV4IGRpcmVjdGlvbj1cInJvd1wiIGdhcD1cInhzXCIgYWxpZ249XCJjZW50ZXJcIj5cbiAgICAgIHtpY29ufVxuICAgICAgPFRleHQgaW5saW5lIHZhcmlhbnQ9XCJtaWNyb2NvcHlcIj5cbiAgICAgICAge3JvdW5kZWQgPT09IDAgPyBzYW1lIDogYCR7dGV4dChNYXRoLmFicyhyb3VuZGVkKSl9IHNpbmNlIHRoZSBzYXZlYH1cbiAgICAgIDwvVGV4dD5cbiAgICA8L0ZsZXg+XG4gICk7XG59XG5cbi8qKiBBIHNob3J0IG5vdGUsIGF0IG1vc3QgdHdvIGxpbmVzIGluIGEgbmFycm93IGJveCwgc3VjaCBhcyBcIlVzZWQgaW4gdGhlIGRyYWZ0IHF1b3RlLCA0IERlYyAyMDI2XCIsXG4gICAgYW5kIGFuIOKTmCB3aXRoIHRoZSB3aG9sZSBzZW50ZW5jZSBvbiBob3Zlci4gQSBUZXh0IGNhbid0IHRha2UgYSBob3ZlcjsgYSBMaW5rIGNhbiwgc28gdGhlIOKTmCBpc1xuICAgIGEgbGluayB0aGF0IGdvZXMgbm93aGVyZS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBOb3RlTW9yZSh7IG5vdGUsIG1vcmUgfTogeyBub3RlOiBzdHJpbmc7IG1vcmU6IHN0cmluZyB8IG51bGwgfSkge1xuICByZXR1cm4gKFxuICAgIDxUZXh0IGlubGluZSB2YXJpYW50PVwibWljcm9jb3B5XCI+XG4gICAgICB7bm90ZX1cbiAgICAgIHttb3JlID8gXCIgXCIgOiBudWxsfVxuICAgICAge21vcmUgPyAoXG4gICAgICAgIDxMaW5rXG4gICAgICAgICAgaHJlZj1cIlwiXG4gICAgICAgICAgcHJldmVudERlZmF1bHRcbiAgICAgICAgICB2YXJpYW50PVwiZGFya1wiXG4gICAgICAgICAgb3ZlcmxheT17PFRvb2x0aXAgcGxhY2VtZW50PVwiYm90dG9tXCI+e21vcmV9PC9Ub29sdGlwPn1cbiAgICAgICAgPlxuICAgICAgICAgIOKTmFxuICAgICAgICA8L0xpbms+XG4gICAgICApIDogbnVsbH1cbiAgICA8L1RleHQ+XG4gICk7XG59XG5cbi8qKiBBIGNoYW5nZSB0aGUgc2F2ZSBkb2Vzbid0IGhhdmUgeWV0OiBhIHllbGxvdyBhcnJvdywgdXAgb3IgZG93bi4gKi9cbmZ1bmN0aW9uIFVuc2F2ZWRBcnJvdyh7IHVwIH06IHsgdXA6IGJvb2xlYW4gfSkge1xuICByZXR1cm4gKFxuICAgIDxJY29uXG4gICAgICBuYW1lPXt1cCA/IFwidXBDYXJhdFwiIDogXCJkb3duQ2FyYXRcIn1cbiAgICAgIGNvbG9yPVwid2FybmluZ1wiXG4gICAgICBzaXplPVwic21cIlxuICAgICAgc2NyZWVuUmVhZGVyVGV4dD17dXAgPyBcIlVwXCIgOiBcIkRvd25cIn1cbiAgICAvPlxuICApO1xufVxuXG4vKiogQXQgdGhlIHRvcCwgYWJvdmUgdGhlIHRocmVlIHN0ZXBzLCBpbiBhIGJveCBhcyB3aWRlIGFzIHRoZSBjYXJkOiB0aGUgZXN0aW1hdGUncyBob3VycyBieSBraW5kXG4gICAgYmVmb3JlIHRoZSBBSSBkaXNjb3VudCwgdGhlbiB0aGUgQUkgZGlzY291bnQsIGVhY2ggd2l0aCBob3cgZmFyIGl0IG1vdmVkIHNpbmNlIHRoZSBzYXZlOiB0aGVcbiAgICBtb3ZlcyBhZGQgdXAgdG8gdGhlIHRvdGFsJ3MuIE5vIHNhdmUgdG8gY29tcGFyZSB3aXRoIChzYXZlZFZpZXcgbnVsbCk6IG5vIG1vdmVzLCBhcyBpbiBjYXJkIEEsXG4gICAgd2hpY2ggc2hvd3Mgb25seSB0aGUgc2F2ZWQgZXN0aW1hdGUuIEV2ZXJ5IGtpbmQgc2hvd3MsIDBoIHRvbywgc28gdGhlIHN0cmlwIGtlZXBzIGl0cyBwbGFjZVxuICAgIHdoZW4gYSBraW5kIGdldHMgaG91cnMuIEVxdWFsIGNvbHVtbnMgb2YgYXQgbGVhc3QgODZweDogZml2ZSBpbiBhIHJvdyBmcm9tIGEgY2FyZCBvZiA1MjhweFxuICAgIChhIDE0NDBweCB3aW5kb3cgd2l0aCB0aGUgcmlnaHQgc2lkZWJhciBvcGVuIGdpdmVzIDUzNnB4KSwgZWxzZSBmb3VyIG9yIHRocmVlLCBhbmQgdGhlIHJlc3RcbiAgICBvbiBhIHNlY29uZCByb3cuIE5vdCBjZWxscyBhcyB3aWRlIGFzIHRoZWlyIGNvbnRlbnQ6IEh1YlNwb3QncyBzdGF0dXMgdGFnIHNheXMgaXQgbmVlZHMgNHB4XG4gICAgbGVzcyB0aGFuIGl0IGRyYXdzLCBzbyBhIGNlbGwgYXQgdGhhdCB3aWR0aCBjdXQgdGhlIG5hbWUgc2hvcnQgKFwiRGVzaWdcIikuICovXG5leHBvcnQgZnVuY3Rpb24gS2luZFN0cmlwKHtcbiAgdmlldyxcbiAgc2F2ZWRWaWV3LFxufToge1xuICB2aWV3OiBFc3RpbWF0ZVZpZXc7XG4gIHNhdmVkVmlldzogRXN0aW1hdGVWaWV3IHwgbnVsbDtcbn0pIHtcbiAgY29uc3Qgb2ZmID0gKG9mOiBFc3RpbWF0ZVZpZXcpID0+IG9mLmRpc2NvdW50Py5ob3VycyA/PyAwO1xuICBjb25zdCBjZWxsID0gKGtleTogc3RyaW5nLCBuYW1lOiBSZWFjdE5vZGUsIGhvdXJzOiBzdHJpbmcsIGNoYW5nZTogbnVtYmVyIHwgbnVsbCkgPT4gKFxuICAgIDxGbGV4IGtleT17a2V5fSBkaXJlY3Rpb249XCJjb2x1bW5cIiBnYXA9XCJmbHVzaFwiPlxuICAgICAge25hbWV9XG4gICAgICA8RmxleCBkaXJlY3Rpb249XCJyb3dcIiBhbGlnbj1cImNlbnRlclwiIGdhcD1cInhzXCI+XG4gICAgICAgIDxUZXh0IGlubGluZSB2YXJpYW50PVwibWljcm9jb3B5XCI+XG4gICAgICAgICAge2hvdXJzfVxuICAgICAgICA8L1RleHQ+XG4gICAgICAgIDxNb3ZlIGNoYW5nZT17Y2hhbmdlfSAvPlxuICAgICAgPC9GbGV4PlxuICAgIDwvRmxleD5cbiAgKTtcbiAgcmV0dXJuIChcbiAgICA8VGlsZSBjb21wYWN0PlxuICAgICAgPEF1dG9HcmlkIGNvbHVtbldpZHRoPXs4Nn0gZmxleGlibGUgZ2FwPVwic21cIj5cbiAgICAgICAge2hvdXJzS2luZHMubWFwKChraW5kKSA9PlxuICAgICAgICAgIGNlbGwoXG4gICAgICAgICAgICBraW5kLFxuICAgICAgICAgICAgPEZpZ3VyZSBraW5kPXtraW5kfSB0ZXh0PXtraW5kTmFtZVtraW5kXX0gLz4sXG4gICAgICAgICAgICBob3Vyc1RleHQodmlldy50b3RhbHNba2luZF0pLFxuICAgICAgICAgICAgc2F2ZWRWaWV3ID8gdmlldy50b3RhbHNba2luZF0gLSBzYXZlZFZpZXcudG90YWxzW2tpbmRdIDogbnVsbCxcbiAgICAgICAgICApLFxuICAgICAgICApfVxuICAgICAgICB7Y2VsbChcbiAgICAgICAgICBcImRpc2NvdW50XCIsXG4gICAgICAgICAgPFRleHQgaW5saW5lIHZhcmlhbnQ9XCJtaWNyb2NvcHlcIj5cbiAgICAgICAgICAgIHt2aWV3LmRpc2NvdW50ID8gYEFJIGRpc2NvdW50LCAke3ZpZXcuZGlzY291bnQucGVyY2VudH0lYCA6IFwiQUkgZGlzY291bnRcIn1cbiAgICAgICAgICA8L1RleHQ+LFxuICAgICAgICAgIHZpZXcuZGlzY291bnQgPyBg4oiSJHtob3Vyc1RleHQodmlldy5kaXNjb3VudC5ob3Vycyl9YCA6IFwiMGhcIixcbiAgICAgICAgICAvKiBMZXNzIGRpc2NvdW50LCBtb3JlIGhvdXJzICovXG4gICAgICAgICAgc2F2ZWRWaWV3ID8gb2ZmKHNhdmVkVmlldykgLSBvZmYodmlldykgOiBudWxsLFxuICAgICAgICApfVxuICAgICAgPC9BdXRvR3JpZD5cbiAgICA8L1RpbGU+XG4gICk7XG59XG5cbi8qKiBPbmUgbW92ZSBzaW5jZSB0aGUgc2F2ZSwgYWZ0ZXIgdGhlIGhvdXJzOiBcIisxMmhcIiBvciBcIuKIkjEyaFwiIGluIGEgeWVsbG93IHRhZywgYXMgeWVsbG93IG1lYW5zXG4gICAgbm90IHNhdmVkIHlldCBpbiB0aGUgd2hvbGUgY2FyZDsgYSBkYXNoIGZvciBub25lLCBub3RoaW5nIHdoZW4gbm90aGluZyBpcyBzYXZlZC4gU2lnbnMsIG5vdFxuICAgIHRoZSBhcnJvdzogYW4gaWNvbiBpbnNpZGUgYSB0YWcgbWF5IG5vdCBzaG93LiAqL1xuZnVuY3Rpb24gTW92ZSh7IGNoYW5nZSB9OiB7IGNoYW5nZTogbnVtYmVyIHwgbnVsbCB9KSB7XG4gIGlmIChjaGFuZ2UgPT09IG51bGwpIHJldHVybiBudWxsO1xuICBjb25zdCByb3VuZGVkID0gTWF0aC5yb3VuZChjaGFuZ2UgKiAxMDApIC8gMTAwO1xuICBpZiAocm91bmRlZCA9PT0gMCkge1xuICAgIHJldHVybiAoXG4gICAgICA8VGV4dCBpbmxpbmUgdmFyaWFudD1cIm1pY3JvY29weVwiPlxuICAgICAgICDigJRcbiAgICAgIDwvVGV4dD5cbiAgICApO1xuICB9XG4gIHJldHVybiA8VGFnIHZhcmlhbnQ9XCJ3YXJuaW5nXCI+e2Ake3JvdW5kZWQgPiAwID8gXCIrXCIgOiBcIuKIklwifSR7aG91cnNUZXh0KE1hdGguYWJzKHJvdW5kZWQpKX1gfTwvVGFnPjtcbn1cblxuLyoqIFN0ZXAgMzogdGhlIHF1b3RlIHRvdGFsIGF0IHRoZSBkZWFsJ3MgcmF0ZSBhbmQgZXh0cmEgZGlzY291bnQsIGl0cyBjaGFuZ2Ugc2luY2UgdGhlIHNhdmUgKG9yXG4gICAgYSBub3RlLCBpbiBjYXJkIEEpLCB0aGUgZHJhZnQgcXVvdGUncyBzdGF0ZSwgYW5kIENyZWF0ZSBxdW90ZS4gV2hvbGUgYW1vdW50czogd2l0aCBjZW50cywgXCIxNCw5MjAuMDAgVVNEXCIgaXMgd2lkZXIgdGhhblxuICAgIHRoZSBib3ggYXQgMTQ0MHB4OyB0aGUgUXVvdGUgdGFiIGtlZXBzIHRoZSBjZW50cy4gKi9cbmV4cG9ydCBmdW5jdGlvbiBRdW90ZVN0ZXAoe1xuICB2aWV3LFxuICBzYXZlZFZpZXcsXG4gIGRlYWwsXG4gIHN0YXRlLFxuICBidXN5LFxuICBkaXNhYmxlZCxcbiAgb25RdW90ZSxcbiAgbm90ZSxcbn06IHtcbiAgLyoqIFRoZSBlc3RpbWF0ZTsgbnVsbCB3aGVuIHRoZXJlIGlzIG5vbmUgeWV0LiAqL1xuICB2aWV3OiBFc3RpbWF0ZVZpZXcgfCBudWxsO1xuICBzYXZlZFZpZXc6IEVzdGltYXRlVmlldyB8IG51bGw7XG4gIGRlYWw6IERlYWw7XG4gIHN0YXRlOiBTdGVwc1tcInF1b3RlXCJdO1xuICBidXN5OiBib29sZWFuO1xuICBkaXNhYmxlZDogYm9vbGVhbjtcbiAgb25RdW90ZTogKCkgPT4gdm9pZDtcbiAgLyoqIFVuZGVyIHRoZSB0b3RhbCwgaW5zdGVhZCBvZiBpdHMgY2hhbmdlIHNpbmNlIHRoZSBzYXZlLiAqL1xuICBub3RlPzogc3RyaW5nO1xufSkge1xuICBjb25zdCBwcm9wcyA9IGRlYWwucHJvcGVydGllcztcbiAgY29uc3QgY3VycmVuY3kgPSBkZWFsLmN1cnJlbmN5O1xuICBjb25zdCBwcmV2aWV3ID0gdmlldyA/IGRlYWxQcmV2aWV3KHZpZXcuY29kZSwgZGVhbCkgOiBudWxsO1xuICBjb25zdCBzYXZlZFByZXZpZXcgPSBzYXZlZFZpZXcgPyBkZWFsUHJldmlldyhzYXZlZFZpZXcuY29kZSwgZGVhbCkgOiBudWxsO1xuICBjb25zdCByYXRlID0gbnVtYmVyKHByb3BzW2RlYWxQcm9wcy5yYXRlXSk7XG4gIGNvbnN0IGV4dHJhID0gbnVtYmVyKHByb3BzW2RlYWxQcm9wcy5leHRyYV0pO1xuICBjb25zdCB0ZXJtcyA9IFtcbiAgICByYXRlID8gYCR7cmF0ZS50b0xvY2FsZVN0cmluZyhcImVuLUdCXCIpfSR7Y3VycmVuY3kgPyBgICR7Y3VycmVuY3l9YCA6IFwiXCJ9IGFuIGhvdXJgIDogbnVsbCxcbiAgICBleHRyYSA/IGAke2V4dHJhfSUgZXh0cmEgZGlzY291bnRgIDogbnVsbCxcbiAgXS5maWx0ZXIoKHBhcnQpID0+IHBhcnQgIT09IG51bGwpO1xuICByZXR1cm4gKFxuICAgIDxTdGVwQm94XG4gICAgICBzdGVwPXszfVxuICAgICAgdGl0bGU9XCJEcmFmdCBxdW90ZVwiXG4gICAgICBtZXNzYWdlPXs8TWVzc2FnZVRhZyBzdGF0ZT17c3RhdGV9IC8+fVxuICAgICAgZmlndXJlPXtcbiAgICAgICAgPFRvdGFsXG4gICAgICAgICAgbGFiZWw9XCJRdW90ZSB0b3RhbFwiXG4gICAgICAgICAgdmFsdWU9e3ByZXZpZXc/Lm9rID8gbW9uZXkocHJldmlldy50b3RhbCwgY3VycmVuY3ksIGZhbHNlKSA6IFwi4oCUXCJ9XG4gICAgICAgID5cbiAgICAgICAgICB7IXByZXZpZXcgPyAoXG4gICAgICAgICAgICA8VGV4dCBpbmxpbmUgdmFyaWFudD1cIm1pY3JvY29weVwiPlxuICAgICAgICAgICAgICBObyBlc3RpbWF0ZSB5ZXRcbiAgICAgICAgICAgIDwvVGV4dD5cbiAgICAgICAgICApIDogIXByZXZpZXcub2sgPyAoXG4gICAgICAgICAgICA8VGV4dCBpbmxpbmUgdmFyaWFudD1cIm1pY3JvY29weVwiPlxuICAgICAgICAgICAgICBTZXQgdGhlIEhvdXJseSByYXRlIGluIHRoZSBRdW90ZSB0YWJcbiAgICAgICAgICAgIDwvVGV4dD5cbiAgICAgICAgICApIDogbm90ZSA/IChcbiAgICAgICAgICAgIDxUZXh0IGlubGluZSB2YXJpYW50PVwibWljcm9jb3B5XCI+XG4gICAgICAgICAgICAgIHtub3RlfVxuICAgICAgICAgICAgPC9UZXh0PlxuICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICA8U2luY2VTYXZlXG4gICAgICAgICAgICAgIGNoYW5nZT17c2F2ZWRQcmV2aWV3Py5vayA/IHByZXZpZXcudG90YWwgLSBzYXZlZFByZXZpZXcudG90YWwgOiBudWxsfVxuICAgICAgICAgICAgICB0ZXh0PXsoYW1vdW50KSA9PiBtb25leShhbW91bnQsIGN1cnJlbmN5LCBmYWxzZSl9XG4gICAgICAgICAgICAgIHNhbWU9XCJTYW1lIHRvdGFsIGFzIHRoZSBzYXZlXCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9Ub3RhbD5cbiAgICAgIH1cbiAgICAgIGRldGFpbHM9e1xuICAgICAgICAvKiBUaGUgcmF0ZSBhbmQgdGhlIGV4dHJhIGRpc2NvdW50OiBvbiBvbmUgcm93IHdoZW4gdGhlIGJveCBpcyB3aWRlIGVub3VnaCwgZWxzZSBhIGxpbmVcbiAgICAgICAgICAgZWFjaC4gQSBuby1icmVhayBzcGFjZSBhZnRlciB0aGUgY29tbWEsIG5vdCBhIGdhcDogYSBzcGFjZSB3aWRlLCBzbyB0aGUgcm93IGZpdHMgYSBib3hcbiAgICAgICAgICAgb2YgMzAwcHgsIGFuZCBhdCBhIGxpbmUncyBlbmQgaXQgc2hvd3Mgbm90aGluZyAqL1xuICAgICAgICA8RmxleCBkaXJlY3Rpb249XCJyb3dcIiBnYXA9XCJmbHVzaFwiIHdyYXA9XCJ3cmFwXCI+XG4gICAgICAgICAgeyh0ZXJtcy5sZW5ndGggPiAwID8gdGVybXMgOiBbXCJObyByYXRlIHlldFwiXSkubWFwKCh0ZXJtLCBpbmRleCwgYWxsKSA9PiAoXG4gICAgICAgICAgICA8VGV4dCBpbmxpbmUgdmFyaWFudD1cIm1pY3JvY29weVwiIGtleT17dGVybX0+XG4gICAgICAgICAgICAgIHtpbmRleCA8IGFsbC5sZW5ndGggLSAxID8gYCR7dGVybX0swqBgIDogdGVybX1cbiAgICAgICAgICAgIDwvVGV4dD5cbiAgICAgICAgICApKX1cbiAgICAgICAgPC9GbGV4PlxuICAgICAgfVxuICAgICAgYnV0dG9ucz17XG4gICAgICAgIC8qIEluIGEgcm93OiBhIGJ1dHRvbiBhbG9uZSBpbiBhIGNvbHVtbiB3b3VsZCBzdHJldGNoIHRvIHRoZSBib3gncyB3aWR0aCAqL1xuICAgICAgICA8RmxleCBkaXJlY3Rpb249XCJyb3dcIj5cbiAgICAgICAgICA8QnV0dG9uIHNpemU9XCJzbVwiIGRpc2FibGVkPXtkaXNhYmxlZH0gb25DbGljaz17b25RdW90ZX0+XG4gICAgICAgICAgICB7YnVzeSA/IFwiTWFraW5nIHRoZSBxdW90ZeKAplwiIDogXCJDcmVhdGUgcXVvdGVcIn1cbiAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgPC9GbGV4PlxuICAgICAgfVxuICAgIC8+XG4gICk7XG59XG5cbi8qKiBcIlBsYXRmb3JtIHBhY2thZ2Ug4pOYXCI6IHdoeSwgb24gaG92ZXIuICovXG5leHBvcnQgZnVuY3Rpb24gUGFja2FnZVRhZyh7IHZpZXcgfTogeyB2aWV3OiBFc3RpbWF0ZVZpZXcgfSkge1xuICByZXR1cm4gPFdoeVRhZyB0ZXh0PXtgJHt2aWV3LnBhY2thZ2VMYWJlbH0gcGFja2FnZWB9IHdoeT17dmlldy5wYWNrYWdlUmVhc29uc30gLz47XG59XG5cbi8qKiBcIkNvbnRlbnQgSHViIFByb2Zlc3Npb25hbCDik5hcIjogd2h5LCBvbiBob3Zlci4gKi9cbmV4cG9ydCBmdW5jdGlvbiBFZGl0aW9uVGFnKHsgdmlldyB9OiB7IHZpZXc6IEVzdGltYXRlVmlldyB9KSB7XG4gIHJldHVybiA8V2h5VGFnIHRleHQ9e3ZpZXcuZWRpdGlvbn0gd2h5PXt2aWV3LmVkaXRpb25SZWFzb25zfSAvPjtcbn1cblxuLyoqIEEgZ3JleSB0YWc7IHdpdGggcmVhc29ucywgYW4g4pOYIGFuZCBvbiBob3ZlciBcIldoeTpcIiwgdGhlbiBlYWNoIHJlYXNvbiBvbiBhIGxpbmUgb2YgaXRzIG93bi4gKi9cbmZ1bmN0aW9uIFdoeVRhZyh7IHRleHQsIHdoeSB9OiB7IHRleHQ6IHN0cmluZzsgd2h5OiByZWFkb25seSBzdHJpbmdbXSB9KSB7XG4gIGlmICh3aHkubGVuZ3RoID09PSAwKSByZXR1cm4gPFRhZz57dGV4dH08L1RhZz47XG4gIGNvbnN0IHRpcCA9IChcbiAgICA8VG9vbHRpcCBwbGFjZW1lbnQ9XCJib3R0b21cIj5cbiAgICAgIDxGbGV4IGRpcmVjdGlvbj1cImNvbHVtblwiIGdhcD1cImZsdXNoXCI+XG4gICAgICAgIHtbXCJXaHk6XCIsIC4uLndoeS5tYXAoKHJlYXNvbikgPT4gYOKAoiAke3JlYXNvbn1gKV0ubWFwKChsaW5lKSA9PiAoXG4gICAgICAgICAgPFRleHQgaW5saW5lIGtleT17bGluZX0+XG4gICAgICAgICAgICB7bGluZX1cbiAgICAgICAgICA8L1RleHQ+XG4gICAgICAgICkpfVxuICAgICAgPC9GbGV4PlxuICAgIDwvVG9vbHRpcD5cbiAgKTtcbiAgcmV0dXJuIDxUYWcgb3ZlcmxheT17dGlwfT57YCR7dGV4dH0g4pOYYH08L1RhZz47XG59XG5cbi8qKiBTZXQgdXA6IG1ha2VzIHRoZSBkZWFsIHByb3BlcnRpZXMgYW5kIHRoZSBmb3JtLiBTYWZlIHRvIHJ1biBhZ2Fpbi4gQSBidXR0b24gd2hlbiB0aGUgZnVuY3Rpb25cbiAgICBzYXlzIHNvbWV0aGluZyBpcyBtaXNzaW5nLCBhIHNtYWxsIGxpbmsgb3RoZXJ3aXNlLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIFNldHVwQnV0dG9uKHtcbiAgbmVlZGVkLFxuICBvbkRvbmUsXG59OiB7XG4gIG5lZWRlZDogYm9vbGVhbjtcbiAgb25Eb25lOiAocmVzdWx0OiBBY3Rpb25SZXN1bHQpID0+IHZvaWQ7XG59KSB7XG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKCkgPT4ge1xuICAgIHNldEJ1c3kodHJ1ZSk7XG4gICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgY2FsbEZ1bmN0aW9uKHsgYWN0aW9uOiBcInNldHVwXCIgfSk7XG4gICAgc2V0QnVzeShmYWxzZSk7XG4gICAgb25Eb25lKHJlc3VsdCk7XG4gIH07XG4gIHJldHVybiBuZWVkZWQgPyAoXG4gICAgPEZsZXggZGlyZWN0aW9uPVwicm93XCIgZ2FwPVwic21cIiBhbGlnbj1cImNlbnRlclwiPlxuICAgICAgPEJ1dHRvbiBzaXplPVwic21cIiB2YXJpYW50PVwicHJpbWFyeVwiIGRpc2FibGVkPXtidXN5fSBvbkNsaWNrPXtydW59PlxuICAgICAgICB7YnVzeSA/IFwiU2V0dGluZyB1cOKAplwiIDogXCJTZXQgdXBcIn1cbiAgICAgIDwvQnV0dG9uPlxuICAgICAgPFRleHQgdmFyaWFudD1cIm1pY3JvY29weVwiPlxuICAgICAgICBNYWtlcyB0aGUgZGVhbCBwcm9wZXJ0aWVzIGFuZCB0aGUgZm9ybSB0aGUgZXN0aW1hdG9yIHNhdmVzIHRocm91Z2guIFNhZmUgdG8gcnVuIGFnYWluLlxuICAgICAgPC9UZXh0PlxuICAgIDwvRmxleD5cbiAgKSA6IChcbiAgICA8RmxleCBkaXJlY3Rpb249XCJyb3dcIiBnYXA9XCJ4c1wiIGFsaWduPVwiY2VudGVyXCI+XG4gICAgICA8VGV4dCB2YXJpYW50PVwibWljcm9jb3B5XCI+QXBwIHNldCB1cC48L1RleHQ+XG4gICAgICA8QnV0dG9uIHNpemU9XCJ4c1wiIHZhcmlhbnQ9XCJzZWNvbmRhcnlcIiBkaXNhYmxlZD17YnVzeX0gb25DbGljaz17cnVufT5cbiAgICAgICAge2J1c3kgPyBcIlNldHRpbmcgdXDigKZcIiA6IFwiUnVuIHNldHVwIGFnYWluXCJ9XG4gICAgICA8L0J1dHRvbj5cbiAgICA8L0ZsZXg+XG4gICk7XG59XG4iLCIvKiBDYXJkIEEsIHRoZSBlc3RpbWF0b3Igd2luZG93OiBvcGVucyB0aGUgcHVibGljIGVzdGltYXRvciBvdmVyIHRoZSBkZWFsLiBJdHMgXCJTYXZlIHRvIGRlYWxcIiBzZW5kc1xuICAgdGhlIGVzdGltYXRlIHRocm91Z2ggdGhlIGFwcCdzIGZvcm07IHdoZW4gdGhlIHdpbmRvdyBjbG9zZXMsIHRoZSBjYXJkIGFza3MgdGhlIGFwcCdzIGZ1bmN0aW9uXG4gICBmb3IgdGhhdCBzYXZlIGFuZCB0aGUgZGVhbCBnZXRzIHRoZSBlc3RpbWF0ZS4gSXRzIHRvcCBpcyB0aGUgYnVpbHQtaW4gY2FyZCdzLCBmb3IgdGhlIHNhdmVkXG4gICBlc3RpbWF0ZTogdGhlIGhvdXJzIGJ5IGtpbmQsIHRoZW4gdGhlIHdvcmsncyB0aHJlZSBib3hlcyAodGhlIGVzdGltYXRlLCBpdHMgc2F2ZSB0byB0aGUgZGVhbCxcbiAgIHRoZSBkcmFmdCBxdW90ZSkuIFVuZGVyIHRoZW0gdGhlIHNhdmVkIGVzdGltYXRlJ3MgaG91cnMgYW5kIHRoZSBkcmFmdCBxdW90ZSdzIGxpbmVzLCBpbiB0YWJzLiAqL1xuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VTdGF0ZSB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHtcbiAgQnV0dG9uLFxuICBEaXZpZGVyLFxuICBGbGV4LFxuICBMaW5rLFxuICBMb2FkaW5nU3Bpbm5lcixcbiAgVGFiLFxuICBUYWJzLFxuICBUYWcsXG4gIFRleHQsXG4gIGh1YnNwb3QsXG59IGZyb20gXCJAaHVic3BvdC91aS1leHRlbnNpb25zXCI7XG5pbXBvcnQgdHlwZSB7IENybUNvbnRleHQgfSBmcm9tIFwiQGh1YnNwb3QvdWktZXh0ZW5zaW9uc1wiO1xuaW1wb3J0IHtcbiAgY29kZUZyb21MaW5rLFxuICBkZWFsUHJvcHMsXG4gIGVzdGltYXRlVmlldyxcbiAgZXN0aW1hdG9yVXJsLFxuICBzdGVwU3RhdGVzLFxuICB3aW5kb3dQYXJhbXMsXG59IGZyb20gXCIuL2dlbmVyYXRlZC9lbmdpbmUuanNcIjtcbmltcG9ydCB7XG4gIHR5cGUgQWN0aW9uUmVzdWx0LFxuICB0eXBlIEFjdGlvbnMsXG4gIEJyZWFrZG93bixcbiAgY2FsbEZ1bmN0aW9uLFxuICBob3Vyc1RleHQsXG4gIEtpbmRTdHJpcCxcbiAgTWVzc2FnZVRhZyxcbiAgbmV3U2Vzc2lvbixcbiAgTm90ZU1vcmUsXG4gIFBhY2thZ2VUYWcsXG4gIFF1b3RlU3RlcCxcbiAgUXVvdGVUYWIsXG4gIFJlc3VsdEFsZXJ0LFxuICBTZXR1cEJ1dHRvbixcbiAgU3RlcEJveCxcbiAgU3RlcFJvdyxcbiAgVG90YWwsXG4gIHVzZURlYWwsXG59IGZyb20gXCIuL3NoYXJlZC50c3hcIjtcblxudHlwZSBQcm9wcyA9IHtcbiAgY29udGV4dDogQ3JtQ29udGV4dDtcbiAgYWN0aW9uczogQWN0aW9ucztcbn07XG5cbmh1YnNwb3QuZXh0ZW5kPFwiY3JtLnJlY29yZC50YWJcIj4oKHsgY29udGV4dCwgYWN0aW9ucyB9OiBQcm9wcykgPT4gKFxuICA8V2luZG93Q2FyZCBjb250ZXh0PXtjb250ZXh0fSBhY3Rpb25zPXthY3Rpb25zfSAvPlxuKSk7XG5cbnR5cGUgQnVzeSA9IFwiXCIgfCBcIm9wZW5cIiB8IFwicmVhZFwiIHwgXCJxdW90ZVwiO1xuXG5mdW5jdGlvbiBXaW5kb3dDYXJkKHsgY29udGV4dCwgYWN0aW9ucyB9OiBQcm9wcykge1xuICBjb25zdCBkZWFsID0gdXNlRGVhbChhY3Rpb25zKTtcbiAgY29uc3QgZGVhbElkID0gU3RyaW5nKGNvbnRleHQuY3JtLm9iamVjdElkKTtcbiAgY29uc3QgW2Zvcm1JZCwgc2V0Rm9ybUlkXSA9IHVzZVN0YXRlPHN0cmluZyB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbYnVzeSwgc2V0QnVzeV0gPSB1c2VTdGF0ZTxCdXN5PihcIlwiKTtcbiAgY29uc3QgW3Jlc3VsdCwgc2V0UmVzdWx0XSA9IHVzZVN0YXRlPEFjdGlvblJlc3VsdCB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbc2V0dXBOZWVkZWQsIHNldFNldHVwTmVlZGVkXSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW3RhYiwgc2V0VGFiXSA9IHVzZVN0YXRlPFwiaG91cnNcIiB8IFwicXVvdGVcIj4oXCJxdW90ZVwiKTtcblxuICAvKiBUaGUgZm9ybSB0aGUgd2luZG93IHNhdmVzIHRocm91Z2gsIGZvdW5kIG9uY2UsIGJlZm9yZSB0aGUgZmlyc3QgcHJlc3MgKi9cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICB2b2lkIGNhbGxGdW5jdGlvbih7IGFjdGlvbjogXCJwcmVwYXJlXCIgfSkudGhlbigoYW5zd2VyKSA9PiB7XG4gICAgICBpZiAoYW5zd2VyLm9rICYmIGFuc3dlci5mb3JtSWQpIHNldEZvcm1JZChhbnN3ZXIuZm9ybUlkKTtcbiAgICB9KTtcbiAgfSwgW10pO1xuXG4gIGNvbnN0IHByb3BzID0gZGVhbC5wcm9wZXJ0aWVzO1xuICBjb25zdCBzYXZlZCA9IHByb3BzW2RlYWxQcm9wcy5saW5rXTtcbiAgLyogVGhlIHNhdmVkIGVzdGltYXRlLCBhcyB0aGUgY2FyZCBkcmF3cyBpdDogaXRzIGhvdXJzIGFuZCBpdHMgcXVvdGUgKi9cbiAgY29uc3QgdmlldyA9IHVzZU1lbW8oKCkgPT4gKHNhdmVkID8gZXN0aW1hdGVWaWV3KGNvZGVGcm9tTGluayhzYXZlZCkpIDogbnVsbCksIFtzYXZlZF0pO1xuXG4gIGNvbnN0IHJ1biA9IGFzeW5jIChraW5kOiBCdXN5LCBwYXJhbWV0ZXJzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+KSA9PiB7XG4gICAgc2V0QnVzeShraW5kKTtcbiAgICBjb25zdCBhbnN3ZXIgPSBhd2FpdCBjYWxsRnVuY3Rpb24ocGFyYW1ldGVycyk7XG4gICAgc2V0QnVzeShcIlwiKTtcbiAgICBzZXRSZXN1bHQoYW5zd2VyKTtcbiAgICBzZXRTZXR1cE5lZWRlZCghIWFuc3dlci5zZXR1cE5lZWRlZCk7XG4gICAgaWYgKGFuc3dlci5vaykgYXdhaXQgZGVhbC5yZWZldGNoKCk7XG4gICAgcmV0dXJuIGFuc3dlcjtcbiAgfTtcblxuICBjb25zdCBvcGVuV2luZG93ID0gYXN5bmMgKCkgPT4ge1xuICAgIGxldCBmb3JtID0gZm9ybUlkO1xuICAgIGlmICghZm9ybSkge1xuICAgICAgc2V0QnVzeShcIm9wZW5cIik7XG4gICAgICBjb25zdCBhbnN3ZXIgPSBhd2FpdCBjYWxsRnVuY3Rpb24oeyBhY3Rpb246IFwicHJlcGFyZVwiIH0pO1xuICAgICAgc2V0QnVzeShcIlwiKTtcbiAgICAgIGlmICghYW5zd2VyLm9rIHx8ICFhbnN3ZXIuZm9ybUlkKSB7XG4gICAgICAgIHNldFJlc3VsdChhbnN3ZXIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBmb3JtID0gYW5zd2VyLmZvcm1JZDtcbiAgICAgIHNldEZvcm1JZChmb3JtKTtcbiAgICB9XG4gICAgY29uc3Qgc2Vzc2lvbiA9IG5ld1Nlc3Npb24oKTtcbiAgICBjb25zdCBxdWVyeSA9IG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgICAgW3dpbmRvd1BhcmFtcy5zZXNzaW9uXTogc2Vzc2lvbixcbiAgICAgIFt3aW5kb3dQYXJhbXMuZGVhbF06IGRlYWxJZCxcbiAgICAgIFt3aW5kb3dQYXJhbXMucG9ydGFsXTogU3RyaW5nKGNvbnRleHQucG9ydGFsLmlkKSxcbiAgICAgIFt3aW5kb3dQYXJhbXMuZm9ybV06IGZvcm0sXG4gICAgfSk7XG4gICAgY29uc3QgY29kZSA9IGNvZGVGcm9tTGluayhzYXZlZCk7XG4gICAgc2V0UmVzdWx0KG51bGwpO1xuICAgIGFjdGlvbnMub3BlbklmcmFtZU1vZGFsKFxuICAgICAge1xuICAgICAgICB1cmk6IGAke2VzdGltYXRvclVybH0/JHtxdWVyeS50b1N0cmluZygpfSMke2NvZGV9YCxcbiAgICAgICAgd2lkdGg6IDE0NDAsXG4gICAgICAgIGhlaWdodDogOTYwLFxuICAgICAgICB0aXRsZTogXCJXZWJzaXRlIGVzdGltYXRlXCIsXG4gICAgICAgIGZsdXNoOiB0cnVlLFxuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdm9pZCBydW4oXCJyZWFkXCIsIHsgYWN0aW9uOiBcIndpbmRvd1wiLCBkZWFsSWQsIHNlc3Npb24sIGZvcm1JZDogZm9ybSA/PyBcIlwiIH0pO1xuICAgICAgfSxcbiAgICApO1xuICB9O1xuXG4gIGlmIChkZWFsLmlzTG9hZGluZykgcmV0dXJuIDxMb2FkaW5nU3Bpbm5lciBsYWJlbD1cIlJlYWRpbmcgdGhlIGRlYWxcIiAvPjtcblxuICAvKiBUaGUgY2FyZCBzaG93cyBvbmx5IHRoZSBzYXZlZCBlc3RpbWF0ZTogbm90aGluZyBvbiBzY3JlZW4gZGlmZmVycyBmcm9tIHRoZSBzYXZlICovXG4gIGNvbnN0IHN0ZXBzID0gc3RlcFN0YXRlcyh7XG4gICAgc3RhdHVzOiBwcm9wc1tkZWFsUHJvcHMuc3RhdHVzXSxcbiAgICBxdW90ZUlkOiBwcm9wc1tkZWFsUHJvcHMucXVvdGVJZF0sXG4gICAgc2F2ZWRIb3VyczogdmlldyA/IHZpZXcudG90YWxIb3VycyA6IG51bGwsXG4gICAgY2hhbmdlZDogZmFsc2UsXG4gIH0pO1xuXG4gIHJldHVybiAoXG4gICAgPEZsZXggZGlyZWN0aW9uPVwiY29sdW1uXCIgZ2FwPVwic21cIj5cbiAgICAgIHsvKiBBcyB0aGUgYnVpbHQtaW4gY2FyZDogdGhlIGhvdXJzIGJ5IGtpbmQsIHRoZW4gdGhlIHRocmVlIHN0ZXBzLiBObyBtb3ZlcyBzaW5jZSB0aGUgc2F2ZTpcbiAgICAgICAgICB0aGUgY2FyZCBzaG93cyB0aGUgc2F2ZSBpdHNlbGYgKi99XG4gICAgICB7dmlldyA/IDxLaW5kU3RyaXAgdmlldz17dmlld30gc2F2ZWRWaWV3PXtudWxsfSAvPiA6IG51bGx9XG4gICAgICB7LyogV2hhdCB0aGUgY2FyZCBpcyBkb2luZyBzaG93cyBvbiBpdHMgYnV0dG9uLCBub3QgYXMgYSBsaW5lIHRoYXQgY29tZXMgYW5kIGdvZXM6IGEgcHJlc3NcbiAgICAgICAgICBuZXZlciBtb3ZlcyB0aGUgYm94ZXMgKi99XG4gICAgICA8U3RlcFJvdz5cbiAgICAgICAgPFN0ZXBCb3hcbiAgICAgICAgICBzdGVwPXsxfVxuICAgICAgICAgIHRpdGxlPVwiRXN0aW1hdGVcIlxuICAgICAgICAgIG1lc3NhZ2U9e3ZpZXcgPyA8UGFja2FnZVRhZyB2aWV3PXt2aWV3fSAvPiA6IDxUYWc+Tm8gZXN0aW1hdGUgeWV0PC9UYWc+fVxuICAgICAgICAgIGZpZ3VyZT17XG4gICAgICAgICAgICA8VG90YWwgbGFiZWw9XCJUb3RhbCBob3Vyc1wiIHZhbHVlPXt2aWV3ID8gaG91cnNUZXh0KHZpZXcudG90YWxIb3VycykgOiBcIuKAlFwifT5cbiAgICAgICAgICAgICAgPFRleHQgaW5saW5lIHZhcmlhbnQ9XCJtaWNyb2NvcHlcIj5cbiAgICAgICAgICAgICAgICB7dmlldyA/IFwiQ2hhbmdlIGl0IGluIHRoZSBlc3RpbWF0b3JcIiA6IFwiTWFrZSBpdCBpbiB0aGUgZXN0aW1hdG9yXCJ9XG4gICAgICAgICAgICAgIDwvVGV4dD5cbiAgICAgICAgICAgIDwvVG90YWw+XG4gICAgICAgICAgfVxuICAgICAgICAgIGJ1dHRvbnM9e1xuICAgICAgICAgICAgPEZsZXggZGlyZWN0aW9uPVwicm93XCIganVzdGlmeT1cImJldHdlZW5cIiBhbGlnbj1cImNlbnRlclwiIGdhcD1cInNtXCIgd3JhcD1cIndyYXBcIj5cbiAgICAgICAgICAgICAgPEJ1dHRvblxuICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgdmFyaWFudD1cInByaW1hcnlcIlxuICAgICAgICAgICAgICAgIGRpc2FibGVkPXtidXN5ICE9PSBcIlwifVxuICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHZvaWQgb3BlbldpbmRvdygpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAge2J1c3kgPT09IFwib3BlblwiXG4gICAgICAgICAgICAgICAgICA/IFwiT3BlbmluZ+KAplwiXG4gICAgICAgICAgICAgICAgICA6IGJ1c3kgPT09IFwicmVhZFwiXG4gICAgICAgICAgICAgICAgICAgID8gXCJSZWFkaW5nIHRoZSBzYXZl4oCmXCJcbiAgICAgICAgICAgICAgICAgICAgOiBcIk9wZW4gZXN0aW1hdG9yXCJ9XG4gICAgICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICAgICAgICB7dmlldyA/IChcbiAgICAgICAgICAgICAgICA8TGluayBocmVmPXt7IHVybDogdmlldy5saW5rLCBleHRlcm5hbDogdHJ1ZSB9fT5QdWJsaWMgZXN0aW1hdG9yPC9MaW5rPlxuICAgICAgICAgICAgICApIDogbnVsbH1cbiAgICAgICAgICAgIDwvRmxleD5cbiAgICAgICAgICB9XG4gICAgICAgIC8+XG4gICAgICAgIDxTdGVwQm94XG4gICAgICAgICAgc3RlcD17Mn1cbiAgICAgICAgICB0aXRsZT1cIlNhdmUgdG8gZGVhbFwiXG4gICAgICAgICAgbWVzc2FnZT17PE1lc3NhZ2VUYWcgc3RhdGU9e3N0ZXBzLnNhdmV9IC8+fVxuICAgICAgICAgIGZpZ3VyZT17XG4gICAgICAgICAgICA8VG90YWwgbGFiZWw9XCJPbiB0aGUgZGVhbFwiIHZhbHVlPXt2aWV3ID8gaG91cnNUZXh0KHZpZXcudG90YWxIb3VycykgOiBcIuKAlFwifT5cbiAgICAgICAgICAgICAgPE5vdGVNb3JlIG5vdGU9e3N0ZXBzLnNhdmUubm90ZX0gbW9yZT17c3RlcHMuc2F2ZS5tb3JlfSAvPlxuICAgICAgICAgICAgPC9Ub3RhbD5cbiAgICAgICAgICB9XG4gICAgICAgICAgYnV0dG9ucz17XG4gICAgICAgICAgICAvKiBUaGUgc2F2ZSBpcyB0aGUgZXN0aW1hdG9yJ3M6IGl0cyBTYXZlIHRvIGRlYWwgYnV0dG9uLCBpbiB0aGUgd2luZG93ICovXG4gICAgICAgICAgICA8VGV4dCBpbmxpbmUgdmFyaWFudD1cIm1pY3JvY29weVwiPlxuICAgICAgICAgICAgICBTYXZlIHRvIGRlYWwgaW4gdGhlIGVzdGltYXRvciBzYXZlcyBpdCBoZXJlXG4gICAgICAgICAgICA8L1RleHQ+XG4gICAgICAgICAgfVxuICAgICAgICAvPlxuICAgICAgICA8UXVvdGVTdGVwXG4gICAgICAgICAgdmlldz17dmlld31cbiAgICAgICAgICBzYXZlZFZpZXc9e251bGx9XG4gICAgICAgICAgZGVhbD17ZGVhbH1cbiAgICAgICAgICBzdGF0ZT17c3RlcHMucXVvdGV9XG4gICAgICAgICAgYnVzeT17YnVzeSA9PT0gXCJxdW90ZVwifVxuICAgICAgICAgIGRpc2FibGVkPXtidXN5ICE9PSBcIlwiIHx8ICFzYXZlZH1cbiAgICAgICAgICBvblF1b3RlPXsoKSA9PiB2b2lkIHJ1bihcInF1b3RlXCIsIHsgYWN0aW9uOiBcInF1b3RlXCIsIGRlYWxJZCB9KX1cbiAgICAgICAgICBub3RlPVwiRnJvbSB0aGUgZXN0aW1hdGUgb24gdGhlIGRlYWxcIlxuICAgICAgICAvPlxuICAgICAgPC9TdGVwUm93PlxuICAgICAgPFJlc3VsdEFsZXJ0IHJlc3VsdD17cmVzdWx0fSAvPlxuXG4gICAgICB7LyogQXMgaW4gdGhlIGJ1aWx0LWluIGNhcmQsIHRoZSB0YWJzIGFyZSBvbmx5IHRoZSBiYXIsIGFuZCB0aGUgb3BlbiB0YWIncyBjb250ZW50IHNpdHMgdW5kZXJcbiAgICAgICAgICBpdDogYXMgd2lkZSBhcyB0aGUgY2FyZCwgbm90IGluc2lkZSB0aGUgdGFiIHBhbmVsJ3MgcGFkZGluZy4gSHViU3BvdCBrZWVwcyBhIHRhYiB0aXRsZSBhc1xuICAgICAgICAgIGZpcnN0IGRyYXduOiBubyBmaWd1cmVzIGluIHRoZW0gKi99XG4gICAgICB7dmlldyA/IChcbiAgICAgICAgPEZsZXggZGlyZWN0aW9uPVwiY29sdW1uXCIgZ2FwPVwiZmx1c2hcIj5cbiAgICAgICAgICA8VGFic1xuICAgICAgICAgICAgdmFyaWFudD1cImVuY2xvc2VkXCJcbiAgICAgICAgICAgIHNlbGVjdGVkPXt0YWJ9XG4gICAgICAgICAgICBvblNlbGVjdGVkQ2hhbmdlPXsoaWQ6IHN0cmluZyB8IG51bWJlcikgPT4gc2V0VGFiKGlkID09PSBcImhvdXJzXCIgPyBcImhvdXJzXCIgOiBcInF1b3RlXCIpfVxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxUYWIgdGFiSWQ9XCJob3Vyc1wiIHRpdGxlPVwiSG91cnNcIiAvPlxuICAgICAgICAgICAgPFRhYiB0YWJJZD1cInF1b3RlXCIgdGl0bGU9XCJRdW90ZVwiIC8+XG4gICAgICAgICAgPC9UYWJzPlxuICAgICAgICAgIHt0YWIgPT09IFwiaG91cnNcIiA/IDxCcmVha2Rvd24gdmlldz17dmlld30gLz4gOiA8UXVvdGVUYWIgY29kZT17dmlldy5jb2RlfSBkZWFsPXtkZWFsfSAvPn1cbiAgICAgICAgPC9GbGV4PlxuICAgICAgKSA6IG51bGx9XG5cbiAgICAgIDxEaXZpZGVyIC8+XG4gICAgICA8U2V0dXBCdXR0b25cbiAgICAgICAgbmVlZGVkPXtzZXR1cE5lZWRlZH1cbiAgICAgICAgb25Eb25lPXsoYW5zd2VyKSA9PiB7XG4gICAgICAgICAgc2V0UmVzdWx0KGFuc3dlcik7XG4gICAgICAgICAgc2V0U2V0dXBOZWVkZWQoISFhbnN3ZXIuc2V0dXBOZWVkZWQpO1xuICAgICAgICAgIGlmIChhbnN3ZXIuZm9ybUlkKSBzZXRGb3JtSWQoYW5zd2VyLmZvcm1JZCk7XG4gICAgICAgIH19XG4gICAgICAvPlxuICAgIDwvRmxleD5cbiAgKTtcbn1cbiJdLCJuYW1lcyI6WyJSZWFjdCIsIlJlYWN0RGVidWdDdXJyZW50RnJhbWUiLCJjb25maWciLCJzZWxmIiwianN4RGV2UnVudGltZU1vZHVsZSIsInJlcXVpcmUkJDAiLCJjcmVhdGVDb250ZXh0IiwidXNlQ29udGV4dCIsInVzZVJlZiIsIlNlcnZlcmxlc3NFeGVjdXRpb25TdGF0dXMiLCJqc3hSdW50aW1lTW9kdWxlIiwiY3JlYXRlUmVtb3RlUmVhY3RDb21wb25lbnQiLCJfanN4IiwiY3JlYXRlQW5kUmVnaXN0ZXJSZW1vdGVSZWFjdENvbXBvbmVudCIsInVzZUVmZmVjdCIsInVzZUNhbGxiYWNrIiwidXNlUmVkdWNlciIsInVzZVN0YXRlIiwiREVGQVVMVF9PUFRJT05TIiwiaXNSZWNvcmQiLCJfYSIsIm51bWJlciIsIndpdGhEZXNpZ24iLCJydWxlIiwiZ3JvdXBOYW1lIiwibmVlZHMiLCJlYWNoIiwibGlzdCIsInBhY2thZ2VSdWxlcyIsImhvdXJzVGV4dCIsImFtb3VudE9mIiwiZml4ZWRDb3VudCIsInNhbWUiLCJob3VycyIsImdyb3VwcyIsInRpbGVzIiwicGFydHMiLCJub3RlIiwianN4REVWIiwiRnJhZ21lbnQiLCJ0aGlzIiwidXNlTWVtbyJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0lBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBWTJDO0FBQ3pDLE9BQUMsV0FBVztBQUdkLFlBQUlBLFNBQVE7QUFNWixZQUFJLHFCQUFxQixPQUFPLElBQUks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
