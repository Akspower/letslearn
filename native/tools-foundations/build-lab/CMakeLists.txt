cmake_minimum_required(VERSION 3.20)
project(FieldworkMetrics VERSION 1.0.0 LANGUAGES CXX)
include(GNUInstallDirs)
include(CMakePackageConfigHelpers)
include(CTest)
add_library(fieldwork_metrics STATIC src/metrics.cpp)
add_library(Fieldwork::metrics ALIAS fieldwork_metrics)
set_target_properties(fieldwork_metrics PROPERTIES EXPORT_NAME metrics)
target_compile_features(fieldwork_metrics PUBLIC cxx_std_17)
target_include_directories(fieldwork_metrics PUBLIC
  $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
  $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}>)
if(CMAKE_CXX_COMPILER_ID MATCHES "GNU|Clang")
  target_compile_options(fieldwork_metrics PRIVATE -Wall -Wextra -Wpedantic)
endif()
add_executable(frame_budget src/main.cpp)
target_link_libraries(frame_budget PRIVATE Fieldwork::metrics)
if(BUILD_TESTING)
  add_executable(metrics_test src/test.cpp)
  target_link_libraries(metrics_test PRIVATE Fieldwork::metrics)
  add_test(NAME bounds_and_extent COMMAND metrics_test)
  add_test(NAME cli_valid COMMAND frame_budget 12)
  set_tests_properties(cli_valid PROPERTIES PASS_REGULAR_EXPRESSION "required=21 allocation=24")
  add_test(NAME cli_invalid COMMAND frame_budget 8)
  set_tests_properties(cli_invalid PROPERTIES WILL_FAIL TRUE)
endif()
install(TARGETS fieldwork_metrics frame_budget EXPORT FieldworkMetricsTargets
  ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
  RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR})
install(FILES include/metrics.hpp DESTINATION ${CMAKE_INSTALL_INCLUDEDIR})
install(EXPORT FieldworkMetricsTargets FILE FieldworkMetricsTargets.cmake
  NAMESPACE Fieldwork:: DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/FieldworkMetrics)
configure_package_config_file(cmake/FieldworkMetricsConfig.cmake.in
  ${CMAKE_CURRENT_BINARY_DIR}/FieldworkMetricsConfig.cmake
  INSTALL_DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/FieldworkMetrics)
write_basic_package_version_file(${CMAKE_CURRENT_BINARY_DIR}/FieldworkMetricsConfigVersion.cmake
  VERSION ${PROJECT_VERSION} COMPATIBILITY SameMajorVersion)
install(FILES ${CMAKE_CURRENT_BINARY_DIR}/FieldworkMetricsConfig.cmake
  ${CMAKE_CURRENT_BINARY_DIR}/FieldworkMetricsConfigVersion.cmake
  DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/FieldworkMetrics)
set(CPACK_PACKAGE_NAME FieldworkMetrics)
set(CPACK_PACKAGE_VERSION ${PROJECT_VERSION})
set(CPACK_GENERATOR TGZ)
include(CPack)
